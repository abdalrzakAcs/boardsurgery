/* ============================================================
   فصل 13 — التطبيب عن بُعد في الجراحة (Telehealth in Surgery)
   المصدر: Sabiston Textbook of Surgery, 22nd ed., Chapter 13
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
      pageTitle: 'التطبيب عن بُعد في الجراحة — البورد الجراحي',
      title: 'التطبيب عن بُعد في الجراحة',
      brand: 'M Y · E X A M S',
      subtitle: 'Telehealth in Surgery · فصل 13',
      metaItems: [
        { icon: '📖', text: 'فصل 13' },
        { icon: '📱', text: 'التدريب الجراحي وضبط الجودة' },
        { icon: '🌐', text: 'إنكليزي ↔ عربي' },
        { icon: '📊', text: '5 جداول' }
      ],
      footer: {
        brand: 'M Y · E X A M S',
        line1: 'منصة تحضير البورد الجراحي',
        line2: 'المصدر: Sabiston Textbook of Surgery, 22nd ed., Ch. 13 — مادة مُعاد صياغتها ثنائية اللغة للأغراض التعليمية'
      }
    },

    tabs: [
      { id: 'intro', icon: '🎯', label: { en: 'Introduction', ar: 'مقدمة' } },
      { id: 'preop', icon: '📋', label: { en: 'Preoperative Phase', ar: 'الطور قبل الجراحي' } },
      { id: 'intraop', icon: '🤖', label: { en: 'Intraoperative Phase', ar: 'الطور أثناء الجراحة' } },
      { id: 'postop', icon: '🏥', label: { en: 'Postoperative & Postdischarge', ar: 'بعد الجراحة وبعد الخروج' } },
      { id: 'policy', icon: '💳', label: { en: 'Policy, Reimbursement & Equity', ar: 'السياسة والسداد والإنصاف' } },
      { id: 'future', icon: '🚀', label: { en: 'Future of Telehealth', ar: 'مستقبل التطبيب عن بُعد' } },
      { id: 'quiz', icon: '📝', label: { en: 'Question Bank', ar: 'بنك الأسئلة' } }
    ],

    keypoints: {
      center: { en: 'Telehealth in Surgery', ar: 'التطبيب عن بُعد في الجراحة' },
      branches: [
        {
          icon: '🎯', title: { en: 'Definition & Scope', ar: 'التعريف والنطاق' },
          items: [
            { en: 'Care without an in-office visit: live phone/video, messaging, or remote monitoring', ar: 'رعاية دون زيارة عيادية: مكالمة/فيديو حيّ، أو رسائل، أو مراقبة عن بُعد' },
            { en: 'Examined across the 5 ACS phases of surgical care', ar: 'يُدرَس عبر أطوار الرعاية الجراحية الخمسة لـ ACS' }
          ]
        },
        {
          icon: '📋', title: { en: 'Preoperative', ar: 'قبل الجراحة' },
          items: [
            { en: 'Good for medication review, objective data, education, optimization', ar: 'مناسب لمراجعة الأدوية والبيانات الموضوعية والتثقيف والتحسين' },
            { en: 'No delay to surgery, no increased complications; used in burns/trauma triage', ar: 'لا تأخير للجراحة ولا زيادة بالمضاعفات؛ يُستخدم في فرز الحروق والرضوح' }
          ]
        },
        {
          icon: '🤖', title: { en: 'Intraoperative', ar: 'أثناء الجراحة' },
          items: [
            { en: 'Telerobotics (still needs bedside surgeon; latency a barrier)', ar: 'الجراحة الروبوتية عن بُعد (تحتاج جرّاحاً بجانب السرير؛ التأخّر الزمني عائق)' },
            { en: 'Telementoring & teleconsultation for intraoperative decisions', ar: 'الإرشاد والاستشارة عن بُعد للقرارات أثناء الجراحة' }
          ]
        },
        {
          icon: '🏥', title: { en: 'Post-op / Postdischarge', ar: 'بعد الجراحة / بعد الخروج' },
          items: [
            { en: 'Virtual ICU, virtual sitters, Care Hotel, Hospital at Home', ar: 'العناية المشدّدة الافتراضية، المراقبون الافتراضيون، فندق الرعاية، المستشفى في المنزل' },
            { en: 'Postdischarge virtual visits equivalent in safety for low-risk cases', ar: 'الزيارات الافتراضية بعد الخروج مكافئة بالأمان للحالات منخفضة الخطورة' }
          ]
        },
        {
          icon: '💳', title: { en: 'Reimbursement', ar: 'السداد المالي' },
          items: [
            { en: 'Evolving CMS codes: synchronous, audio-only, e-visits, virtual check-ins', ar: 'رموز CMS متطوّرة: متزامنة، صوتية فقط، زيارات إلكترونية، تفقّدات افتراضية' },
            { en: 'RPM, RTM, and interprofessional consultation codes', ar: 'رموز المراقبة الفيزيولوجية والعلاجية عن بُعد والاستشارة بين المهنيين' }
          ]
        },
        {
          icon: '⚖️', title: { en: 'Health Equity', ar: 'الإنصاف الصحي' },
          items: [
            { en: '21M Americans lack reliable home broadband; apps mostly English-only', ar: '21 مليون أمريكي بلا إنترنت منزلي موثوق؛ التطبيقات غالباً بالإنكليزية فقط' },
            { en: 'Must bridge — not widen — disparities (technology & language barriers)', ar: 'يجب أن يجسر الفوارق لا أن يوسّعها (حواجز التقنية واللغة)' }
          ]
        }
      ]
    },

    sections: [
      /* ===================== 1) INTRODUCTION ===================== */
      {
        id: 'intro',
        title: { en: 'Introduction', ar: 'مقدمة' },
        intro: { en: 'Definition of telehealth, its benefits and limitations, and the scope of this chapter.', ar: 'تعريف التطبيب عن بُعد، ومنافعه وحدوده، ونطاق هذا الفصل.' },
        blocks: [
          {
            type: 'paragraph', hy: '★ تعريف التطبيب عن بُعد ومنافعه وحدوده — عالي العائد',
            html: {
              en: `Telehealth is defined by the US Health and Human Services as the ability for a healthcare provider to care for a patient without an in-office visit and includes live conversation by phone or video chat, sent and received messages, or remote monitoring.<sup>1</sup> Benefits and limitations of telehealth—particularly in surgery—are active areas of ongoing investigation. Established benefits include limited exposure to other people with potentially communicable diseases (notably COVID-19) and the elimination of the requirement for patient travel and associated needs (such as time off for work or securing childcare). Other potential benefits include reduced wait time for an appointment and increased access to specialists located in other geographic regions. Limitations include dependence on technology, connectivity, and patient-centered design as well as potential impacts on reimbursement and efficiency.`,
              ar: `يُعرّف التطبيب عن بُعد من قِبل وزارة الصحة والخدمات الإنسانية الأمريكية بأنه قدرة مقدّم الرعاية الصحية على رعاية المريض دون زيارةٍ في العيادة، ويشمل المحادثة الحيّة عبر الهاتف أو الدردشة المرئية، والرسائل المُرسَلة والمُستقبَلة، أو المراقبة عن بُعد.<sup>1</sup> ومنافع التطبيب عن بُعد وحدوده — لا سيما في الجراحة — هي مجالاتٌ نشطة من البحث المستمر. وتشمل المنافع الراسخة الحدّ من التعرّض لأشخاصٍ آخرين قد يحملون أمراضاً معدية (وبخاصة كوفيد-19) وإلغاء اشتراط سفر المريض وما يرتبط به من احتياجات (مثل الإجازة من العمل أو تأمين رعاية الأطفال). وتشمل المنافع المحتملة الأخرى تقليل زمن الانتظار للموعد وزيادة الوصول إلى الاختصاصيين الموجودين في مناطقَ جغرافية أخرى. أما الحدود فتشمل الاعتماد على التقنية والاتصال والتصميم المتمحور حول المريض، إضافةً إلى التأثيرات المحتملة في السداد المالي والكفاءة.`
            }
          },
          {
            type: 'paragraph',
            html: {
              en: `This chapter will explore current evidence on use of telehealth across the five phases of surgical care as outlined by the American College of Surgeons,<sup>2</sup> the role of policy in supporting and hindering telehealth expansion, and future goals.`,
              ar: `سيستكشف هذا الفصل الأدلة الحالية على استخدام التطبيب عن بُعد عبر أطوار الرعاية الجراحية الخمسة كما حدّدتها الكلية الأمريكية للجرّاحين،<sup>2</sup> ودور السياسة في دعم توسّع التطبيب عن بُعد وعرقلته، والأهداف المستقبلية.`
            }
          }
        ]
      },

      /* ===================== 2) PREOPERATIVE PHASE ===================== */
      {
        id: 'preop',
        title: { en: 'Preoperative Phase of Care', ar: 'الطور قبل الجراحي من الرعاية' },
        intro: { en: 'Telehealth from initial decision-making through the immediate preoperative window, including urgent surgical conditions and ERPs.', ar: 'التطبيب عن بُعد من اتخاذ القرار الأولي حتى النافذة المباشرة قبل الجراحة، بما في ذلك الحالات الجراحية العاجلة وبرامج التعافي المعزَّز.' },
        blocks: [
          {
            type: 'paragraph', hy: '★ التطبيب قبل الجراحة لا يؤخّر العمل الجراحي — عالي العائد',
            html: {
              en: `The preoperative phase of care encompasses the time from initial decision-making—in which appropriateness of surgical care is determined—until the immediate preoperative phase begins and includes the activities outlined in Table 13.1.<sup>3</sup>`,
              ar: `يشمل الطور قبل الجراحي من الرعاية المدة الممتدة من اتخاذ القرار الأولي — الذي يُحدَّد فيه مدى ملاءمة الرعاية الجراحية — حتى بدء الطور المباشر قبل الجراحة، ويتضمّن الأنشطة المُوضَّحة في الجدول 13.1.<sup>3</sup>`
            }
          },
          {
            type: 'paragraph',
            html: {
              en: `Use of telehealth in preoperative surgical assessment has been evaluated across a variety of procedures,<sup>4–6</sup> and in the published literature it has not been associated with delays to surgery (and in some cases was associated with a shorter time to surgery) or increased complications. Telehealth lends itself well to both reviewing medications and evaluating objective preoperative information—most of these data points are available only via the electronic medical record and can be seen simultaneously by both the patient and the surgical team. Telehealth has also been described for preoperative optimization of chronic disease management<sup>7</sup> and preoperative medical evaluation.<sup>8</sup> Perioperative surgical homes have also been suggested as a way to increase the focus on patient-centered care and have included use of telehealth.<sup>9</sup>`,
              ar: `جرى تقييم استخدام التطبيب عن بُعد في التقييم الجراحي قبل العملية عبر مجموعةٍ متنوعة من الإجراءات،<sup>4–6</sup> ولم يرتبط في الأدبيات المنشورة بتأخيرٍ للجراحة (بل ارتبط في بعض الحالات بزمنٍ أقصر حتى الجراحة) ولا بزيادة المضاعفات. ويُناسب التطبيب عن بُعد جيداً مراجعة الأدوية وتقييم المعلومات الموضوعية قبل الجراحة على حدٍّ سواء — إذ إن معظم نقاط البيانات هذه متاحة فقط عبر السجل الطبي الإلكتروني ويمكن أن يراها المريض والفريق الجراحي في آنٍ واحد. كما وُصِف التطبيب عن بُعد لتحسين تدبير الأمراض المزمنة قبل الجراحة<sup>7</sup> وللتقييم الطبي قبل الجراحة.<sup>8</sup> واقتُرحت أيضاً البيوت الجراحية المحيطة بالعمل الجراحي وسيلةً لزيادة التركيز على الرعاية المتمحورة حول المريض، وقد تضمّنت استخدام التطبيب عن بُعد.<sup>9</sup>`
            }
          },
          {
            type: 'paragraph',
            html: {
              en: `In an assessment of the effect of telehealth visits on financial reimbursement, there was not a difference in the charge-to-collection ratio for telehealth encounters. Although there was a higher ratio of lower-level visits, potential decreases in overall reimbursement may be offset by reallocation of clinic resources or improved patient experience.<sup>10</sup>`,
              ar: `في تقييمٍ لتأثير زيارات التطبيب عن بُعد في السداد المالي، لم يكن هناك فرقٌ في نسبة الفوترة إلى التحصيل في لقاءات التطبيب عن بُعد. ومع وجود نسبةٍ أعلى من الزيارات منخفضة المستوى، فإن أي انخفاضٍ محتمل في السداد الإجمالي قد يُعوَّض بإعادة توزيع موارد العيادة أو بتحسّن تجربة المريض.<sup>10</sup>`
            }
          },
          {
            type: 'paragraph', hy: '★ التطبيب عن بُعد في الحالات الجراحية العاجلة (الحروق والرضوح وEGS)',
            html: {
              en: `In addition to being used for elective preoperative surgical evaluation, telehealth has also been used in the remote evaluation of patients with urgent surgical conditions, including burns and trauma.<sup>11,12</sup> In the burn literature, the majority of patients after telehealth consultation were able to be seen in outpatient clinics for ongoing care.<sup>12</sup> Similarly, in the trauma population, the primary end goals of "teletrauma" have been described as reducing potentially avoidable interfacility transfers and eliminating potentially preventable pretransfer deaths.<sup>12</sup> Although telehealth is less well described in emergency general surgery (EGS), use of virtual triage for patients in free-standing emergency departments (EDs)<sup>13,14</sup> and patients undergoing interhospital transfer to a lower-acuity hospital<sup>15</sup> has been described to be safe and efficient. Recently, the possibility of introducing telehealth consultations to support management decision-making was suggested<sup>16</sup> as a potential intervention to mitigate adverse outcomes known to be associated with the complexity of EGS patients.`,
              ar: `بالإضافة إلى استخدامه في التقييم الجراحي الانتخابي قبل العملية، استُخدم التطبيب عن بُعد أيضاً في التقييم عن بُعد للمرضى ذوي الحالات الجراحية العاجلة، بما في ذلك الحروق والرضوح.<sup>11,12</sup> ففي أدبيات الحروق، تمكّن معظم المرضى بعد استشارة التطبيب عن بُعد من مراجعة العيادات الخارجية للرعاية المستمرة.<sup>12</sup> وبالمثل، في فئة الرضوح، وُصِفت الأهداف الرئيسية النهائية لـ«الرضوح عن بُعد» (teletrauma) بأنها تقليل عمليات النقل بين المنشآت التي يمكن تجنّبها وإلغاء الوفيات قبل النقل التي يمكن الوقاية منها.<sup>12</sup> ومع أن التطبيب عن بُعد أقل وصفاً في الجراحة العامة الإسعافية (EGS)، فقد وُصِف استخدام الفرز الافتراضي للمرضى في أقسام الطوارئ المستقلة (EDs)<sup>13,14</sup> وللمرضى الخاضعين للنقل بين المستشفيات إلى مستشفى أقل حدّة<sup>15</sup> بأنه آمنٌ وفعّال. ومؤخراً، اقتُرحت إمكانية إدخال استشارات التطبيب عن بُعد لدعم اتخاذ قرارات التدبير<sup>16</sup> كتدخّلٍ محتمل للتخفيف من المُخرَجات السلبية المعروف ارتباطها بتعقيد مرضى الجراحة العامة الإسعافية.`
            }
          },
          {
            type: 'table', hy: '★ الجدول 13.1 — القدرة على استخدام التطبيب قبل الجراحة',
            caption: { en: 'TABLE 13.1 — Utilization of Telehealth in the Preoperative Phase of Care', ar: 'الجدول 13.1 — استخدام التطبيب عن بُعد في الطور قبل الجراحي من الرعاية' },
            headers: [
              { en: 'Preoperative phase of care work', ar: 'عمل الطور قبل الجراحي من الرعاية' },
              { en: 'Ability to use telehealth?', ar: 'القدرة على استخدام التطبيب عن بُعد؟' }
            ],
            rows: [
              [{ en: 'Optimizing chronic disease management', ar: 'تحسين تدبير الأمراض المزمنة' }, { en: 'Variable<sup>a</sup>', ar: 'متغيّر<sup>a</sup>' }],
              [{ en: 'Coordinating input from multiple disciplines', ar: 'تنسيق المُدخَلات من اختصاصاتٍ متعددة' }, { en: 'Variable<sup>a</sup>', ar: 'متغيّر<sup>a</sup>' }],
              [{ en: 'Reevaluating the appropriateness of all prescribed drugs', ar: 'إعادة تقييم ملاءمة جميع الأدوية الموصوفة' }, { en: 'Yes', ar: 'نعم' }],
              [{ en: 'Patient education', ar: 'تثقيف المريض' }, { en: 'Yes', ar: 'نعم' }],
              [{ en: 'Evaluating objective preoperative information (labs and other studies)', ar: 'تقييم المعلومات الموضوعية قبل الجراحة (التحاليل وغيرها من الدراسات)' }, { en: 'Yes', ar: 'نعم' }],
              [{ en: 'Planning for postoperative needs', ar: 'التخطيط للاحتياجات بعد الجراحة' }, { en: 'Unknown', ar: 'غير معروف' }]
            ]
          },
          {
            type: 'info-box', variant: 'default',
            html: {
              en: `<sup>a</sup>Variable—depends on local resources beyond the surgeon's office.`,
              ar: `<sup>a</sup>متغيّر — يعتمد على الموارد المحلية خارج عيادة الجرّاح.`
            }
          },
          {
            type: 'paragraph',
            html: {
              en: `In the past couple of decades, there has been an increased focus on optimization of the patient in the preoperative phase of care, including enhanced recovery programs (ERPs) and prehabilitation.<sup>17</sup> For ERPs, much of the focus in the preoperative phase is on patient education. The format and delivery of such patient education can vary substantially, and some options can be time and resource consuming. Patient education platforms, created by both electronic medical record vendors and other medical companies, have attempted to leverage the ability of digital communication to provide real-time reminders, virtual checklists, and patient education spaced out across time. Many of the patient education platforms span across the five phases of care, limiting the ability to evaluate the literature assessing the impact specifically in the preoperative space.`,
              ar: `في العقدين الماضيين، تزايد التركيز على تحسين حالة المريض في الطور قبل الجراحي من الرعاية، بما في ذلك برامج التعافي المعزَّز (ERPs) والتأهيل المسبق.<sup>17</sup> وفي برامج التعافي المعزَّز، يتركّز كثيرٌ من الاهتمام في الطور قبل الجراحي على تثقيف المريض. ويمكن أن يتفاوت شكل هذا التثقيف وطريقة تقديمه تفاوتاً كبيراً، وبعض الخيارات قد يستهلك الوقت والموارد. وقد حاولت منصّات تثقيف المرضى، التي أنشأها كلٌّ من بائعي السجلات الطبية الإلكترونية وشركاتٌ طبية أخرى، الاستفادة من قدرة التواصل الرقمي لتقديم تذكيراتٍ آنية، وقوائم تحقّق افتراضية، وتثقيفٍ للمريض موزَّع عبر الزمن. وكثيرٌ من منصّات تثقيف المرضى يمتدّ عبر أطوار الرعاية الخمسة، مما يحدّ من القدرة على تقييم الأدبيات التي تُقيّم الأثر في الحيّز قبل الجراحي تحديداً.`
            }
          },
          {
            type: 'paragraph',
            html: {
              en: `It is worth noting that across both preoperative and postdischarge phases of care, the environmental impacts of telehealth may be substantial, though limited data are currently available.<sup>18</sup>`,
              ar: `تجدر الإشارة إلى أن التأثيرات البيئية للتطبيب عن بُعد، عبر كلٍّ من الطورين قبل الجراحي وبعد الخروج من الرعاية، قد تكون كبيرة، وإن كانت البيانات المتاحة حالياً محدودة.<sup>18</sup>`
            }
          },
          {
            type: 'subheading', text: { en: 'Immediate Preoperative Phase of Care', ar: 'الطور المباشر قبل الجراحي من الرعاية' }
          },
          {
            type: 'paragraph',
            html: {
              en: `The immediate preoperative phase of care encompasses the 24 to 48 hours before the time the patient enters the operating room.<sup>3</sup> The work in this phase of care includes dietary instructions (NPO), initiation of surgical bundles, confirmation of procedure (updated history and physical and site marking), and preoperative medication assessment and ordering (e.g., antibiotics, venous thromboembolism prophylaxis, β-blockers). This work is generally best suited to an in-person approach given the need for physical interventions (site marking) and for all parties to be physically present.`,
              ar: `يشمل الطور المباشر قبل الجراحي من الرعاية الـ 24 إلى 48 ساعة التي تسبق دخول المريض غرفة العمليات.<sup>3</sup> ويتضمّن العمل في هذا الطور من الرعاية تعليمات الحمية (الصيام التام NPO)، وبدء الحزم الجراحية، وتأكيد الإجراء (قصّة وفحص محدَّثان وتعليم الموضع)، وتقييم وطلب الأدوية قبل الجراحة (مثل الصادات، والوقاية من الانصمام الخثاري الوريدي، وحاصرات بيتا). وهذا العمل عموماً أنسب للنهج الحضوري نظراً للحاجة إلى تدخّلاتٍ فيزيائية (تعليم الموضع) ولحضور جميع الأطراف جسدياً.`
            }
          },
          {
            type: 'paragraph',
            html: {
              en: `In this setting, the greatest benefit of virtual technology may be in communication with the patient's family members or other caregivers to provide real-time updates. Notably, this is somewhat outside the scope of the definition of telehealth because in this case the communication is not directly with the patient. However, it is important to note that this use of technology in the healthcare setting may provide great comfort to families both in providing education about what is happening in the preoperative phase and how their loved ones are progressing through those steps.`,
              ar: `في هذا السياق، قد تكون أعظم منفعة للتقنية الافتراضية في التواصل مع أفراد عائلة المريض أو مقدّمي الرعاية الآخرين لتقديم تحديثاتٍ آنية. والجدير بالذكر أن هذا يقع نوعاً ما خارج نطاق تعريف التطبيب عن بُعد لأن التواصل في هذه الحالة ليس مع المريض مباشرةً. ومع ذلك، من المهم ملاحظة أن هذا الاستخدام للتقنية في الإطار الصحي قد يوفّر راحةً كبيرة للعائلات، سواء في تقديم التثقيف حول ما يجري في الطور قبل الجراحي أو حول كيفية تقدّم أحبّائهم عبر تلك الخطوات.`
            }
          }
        ]
      },

      /* ===================== 3) INTRAOPERATIVE PHASE ===================== */
      {
        id: 'intraop',
        title: { en: 'Intraoperative Phase of Care', ar: 'الطور أثناء الجراحة من الرعاية' },
        intro: { en: 'Three explored uses: telerobotics, telementoring (remote proctoring), and teleconsultation for intraoperative decision-making.', ar: 'ثلاثة استخداماتٍ مُستكشَفة: الجراحة الروبوتية عن بُعد، والإرشاد عن بُعد (المراقبة عن بُعد)، والاستشارة عن بُعد لاتخاذ القرار أثناء الجراحة.' },
        blocks: [
          {
            type: 'paragraph', hy: '★ ثلاثة مجالات للتطبيب أثناء الجراحة — عالي العائد',
            html: {
              en: `This phase is defined from the time the patient enters the operating room until the time they leave it.<sup>3</sup> The intraoperative phase of care is inherently the most "hands-on"—generally requiring physical presence of multiple team members. Despite this, at least three areas of telehealth use have been explored: remote surgery using robotic technology, remote proctoring of technical skills, and remote consultation for intraoperative decision-making (Table 13.2).`,
              ar: `يُعرَّف هذا الطور من وقت دخول المريض غرفة العمليات حتى وقت مغادرته إياها.<sup>3</sup> والطور أثناء الجراحة من الرعاية هو بطبيعته الأكثر اعتماداً على «العمل اليدوي المباشر» — إذ يتطلّب عموماً الحضور الجسدي لعدّة أعضاء من الفريق. ورغم ذلك، استُكشِف ثلاثة مجالاتٍ على الأقل لاستخدام التطبيب عن بُعد: الجراحة عن بُعد باستخدام التقنية الروبوتية، والمراقبة عن بُعد للمهارات التقنية، والاستشارة عن بُعد لاتخاذ القرار أثناء الجراحة (الجدول 13.2).`
            }
          },
          {
            type: 'paragraph',
            html: {
              en: `Direct surgical intervention using robotic technology (telerobotics) was first reported on animal subjects in 2002.<sup>19</sup> At least three studies have been published describing telerobotics in human patients.<sup>20</sup> With the primary surgeon operating remotely, a surgeon is still required to be present at the patient's bedside concurrently for port placement, robot positioning, and any unanticipated events or surgical emergencies. Although telerobotic technology has been demonstrated to be feasible, it has lacked widespread uptake to date. In addition to the need for a surgeon at bedside and necessary technology, concerns about latency rates and potential for lost audio or visual connections may be an ongoing barrier. However, it remains a potential opportunity for disseminating surgical expertise to patients who may benefit from advanced surgical skills for whom travel is either not possible or not feasible.`,
              ar: `سُجِّل التدخّل الجراحي المباشر باستخدام التقنية الروبوتية (الجراحة الروبوتية عن بُعد) لأول مرة على حيواناتٍ مخبرية عام 2002.<sup>19</sup> ونُشِرت ثلاث دراساتٍ على الأقل تصف الجراحة الروبوتية عن بُعد لدى المرضى من البشر.<sup>20</sup> ومع عمل الجرّاح الرئيسي عن بُعد، لا يزال يلزم حضور جرّاحٍ بجانب سرير المريض في الوقت نفسه لوضع المنافذ، وتموضع الروبوت، وأي أحداثٍ غير متوقّعة أو طوارئ جراحية. ومع أن التقنية الروبوتية عن بُعد قد ثبتت جدواها، فإنها افتقرت حتى الآن إلى الانتشار الواسع. وإضافةً إلى الحاجة لجرّاحٍ بجانب السرير وإلى التقنية اللازمة، فإن المخاوف بشأن معدّلات التأخّر الزمني (latency) واحتمال فقدان الاتصال الصوتي أو المرئي قد تكون عائقاً مستمراً. ومع ذلك، تبقى فرصةً محتملة لنشر الخبرة الجراحية لمرضى قد يستفيدون من مهاراتٍ جراحية متقدّمة وممّن يكون السفر بالنسبة إليهم إما غير ممكن أو غير عملي.`
            }
          },
          {
            type: 'paragraph', hy: '★ الإرشاد عن بُعد (telementoring) — مفهومٌ أكثر جدوى',
            html: {
              en: `More conceptually appealing and immediately feasible is use of platforms for telementoring—allowing an experienced surgeon to be coached by an expert during acquisition of new skills.<sup>20</sup> Although many robotic systems are set up to facilitate this by default, many independent platforms also exist to provide telementoring regardless of surgical approach.<sup>20–22</sup> Future studies to evaluate the effect of such telementoring in the adoption of new surgical techniques and subsequently surgical care could support the need for infrastructure to facilitate this use of telehealth.`,
              ar: `أكثر جاذبيةً من الناحية المفاهيمية وأقرب للتطبيق الفوري هو استخدام المنصّات للإرشاد عن بُعد (telementoring) — الذي يتيح لجرّاحٍ خبير أن يُدرَّب من قِبل خبيرٍ آخر أثناء اكتساب مهاراتٍ جديدة.<sup>20</sup> ومع أن كثيراً من الأنظمة الروبوتية مُهيّأة لتيسير ذلك افتراضياً، توجد أيضاً منصّاتٌ مستقلة عديدة لتقديم الإرشاد عن بُعد بغضّ النظر عن المقاربة الجراحية.<sup>20–22</sup> والدراسات المستقبلية لتقييم تأثير هذا الإرشاد عن بُعد في تبنّي التقنيات الجراحية الجديدة وبالتالي الرعاية الجراحية يمكن أن تدعم الحاجة إلى بنيةٍ تحتية لتيسير هذا الاستخدام للتطبيب عن بُعد.`
            }
          },
          {
            type: 'paragraph',
            html: {
              en: `Another use of telehealth in the intraoperative phase of care is remote consultation (teleconsultation). This concept is most commonly applied to consultation with other specialists or primary care physicians, but it may also be considered for intraoperative consultation with surgical specialists or senior surgeons in the setting of unanticipated findings.<sup>16</sup> Though unable to find published descriptions of such processes, in our clinical experience, phone calls are frequently used for this purpose. By definition, telehealth does include phone calls,<sup>1</sup> but it remains unknown if there may be additional benefit to using the technology for telementoring to further the concept of intraoperative teleconsultation. This may also be described as "on-demand telementoring" in which as part of an intraoperative video consultation, the surgeon receiving the consult can participate through shared visualization or even review of surgical video leading up to the time of consultation.`,
              ar: `استخدامٌ آخر للتطبيب عن بُعد في الطور أثناء الجراحة هو الاستشارة عن بُعد (teleconsultation). ويُطبَّق هذا المفهوم غالباً على الاستشارة مع اختصاصيين آخرين أو أطباء الرعاية الأولية، لكنه قد يُؤخَذ بالحسبان أيضاً للاستشارة أثناء الجراحة مع اختصاصيين جراحيين أو جرّاحين كبار في حال وجود موجوداتٍ غير متوقّعة.<sup>16</sup> ومع تعذّر إيجاد أوصافٍ منشورة لمثل هذه العمليات، فإننا في خبرتنا السريرية كثيراً ما نستخدم المكالمات الهاتفية لهذا الغرض. والتطبيب عن بُعد، بحكم تعريفه، يشمل المكالمات الهاتفية،<sup>1</sup> لكن يبقى من غير المعروف ما إذا كانت هناك منفعةٌ إضافية لاستخدام التقنية للإرشاد عن بُعد بغية تعزيز مفهوم الاستشارة عن بُعد أثناء الجراحة. وقد يُوصَف هذا أيضاً بأنه «إرشاد عن بُعد عند الطلب» (on-demand telementoring)، حيث يمكن للجرّاح الذي يتلقّى الاستشارة، كجزءٍ من استشارةٍ مرئية أثناء الجراحة، أن يشارك عبر المشاهدة المشتركة أو حتى مراجعة الفيديو الجراحي حتى وقت الاستشارة.`
            }
          },
          {
            type: 'table', hy: '★ الجدول 13.2 — القدرة على استخدام التطبيب أثناء الجراحة',
            caption: { en: 'TABLE 13.2 — Utilization of Telehealth in the Intraoperative Phase of Care', ar: 'الجدول 13.2 — استخدام التطبيب عن بُعد في الطور أثناء الجراحة من الرعاية' },
            headers: [
              { en: 'Intraoperative phase of care work', ar: 'عمل الطور أثناء الجراحة من الرعاية' },
              { en: 'Ability to use telehealth?', ar: 'القدرة على استخدام التطبيب عن بُعد؟' }
            ],
            rows: [
              [{ en: 'Surgical preincision timeout', ar: 'وقفة ما قبل الشقّ الجراحي (timeout)' }, { en: 'No', ar: 'لا' }],
              [{ en: 'Operation', ar: 'العملية' }, { en: '', ar: '' }],
              [{ en: '• Surgical techniques', ar: '• التقنيات الجراحية' }, { en: 'Yes', ar: 'نعم' }],
              [{ en: '• Surgical decision-making', ar: '• اتخاذ القرار الجراحي' }, { en: 'Yes', ar: 'نعم' }],
              [{ en: 'Anesthesia techniques and comorbidity management', ar: 'تقنيات التخدير وتدبير الأمراض المرافقة' }, { en: 'No', ar: 'لا' }],
              [{ en: 'Antibiotic management', ar: 'تدبير الصادات' }, { en: 'No', ar: 'لا' }],
              [{ en: 'Temperature issues', ar: 'مشاكل الحرارة' }, { en: 'No', ar: 'لا' }],
              [{ en: 'Surgical counts and debriefing', ar: 'العدّ الجراحي والمراجعة الختامية (debriefing)' }, { en: 'No', ar: 'لا' }]
            ]
          }
        ]
      },

      /* ===================== 4) POSTOPERATIVE & POSTDISCHARGE ===================== */
      {
        id: 'postop',
        title: { en: 'Postoperative and Postdischarge Phases of Care', ar: 'الطوران بعد الجراحة وبعد الخروج من الرعاية' },
        intro: { en: 'Virtual critical care, virtual sitters, Care Hotel, Hospital at Home, and postdischarge virtual visits and mHealth apps.', ar: 'العناية المشدّدة الافتراضية، والمراقبون الافتراضيون، وفندق الرعاية، والمستشفى في المنزل، والزيارات الافتراضية بعد الخروج وتطبيقات الصحة النقّالة.' },
        blocks: [
          {
            type: 'paragraph', hy: '★ العناية المشدّدة الافتراضية (Virtual ICU) — أشهر استخدام بعد الجراحة',
            html: {
              en: `The postoperative phase of care encompasses the time from when the patient leaves the operating room until discharge from the hospital or ambulatory care<sup>3</sup> (Table 13.3).`,
              ar: `يشمل الطور بعد الجراحة من الرعاية المدة من مغادرة المريض غرفة العمليات حتى الخروج من المستشفى أو الرعاية الإسعافية<sup>3</sup> (الجدول 13.3).`
            }
          },
          {
            type: 'paragraph',
            html: {
              en: `Virtual critical care may be the most well-known use of telehealth in the postoperative phase of care. A recent scoping review proposed a framework for classifying "use cases" for virtual critical care services (Tables 13.4 and 13.5).<sup>23</sup> The authors concluded that there was proven benefit of a virtual intensive care unit (ICU) for extending coverage and improving compliance but that there had not been demonstrable benefits in terms of reducing transfers. Though this review demonstrated benefit based in the use case of extending coverage, limited cost analysis makes a clear return on investment difficult to quantify. This would likely depend on the currently available infrastructure at any given location; thus, it may vary significantly for any individual facility.`,
              ar: `قد تكون العناية المشدّدة الافتراضية أشهر استخدامٍ للتطبيب عن بُعد في الطور بعد الجراحة من الرعاية. وقد اقترحت مراجعةٌ استطلاعية حديثة إطاراً لتصنيف «حالات الاستخدام» لخدمات العناية المشدّدة الافتراضية (الجدولان 13.4 و13.5).<sup>23</sup> وخلص المؤلفون إلى وجود منفعةٍ مُثبَتة لوحدة العناية المشدّدة (ICU) الافتراضية في توسيع التغطية وتحسين الالتزام، لكن لم تكن هناك منافع قابلة للإثبات من حيث تقليل عمليات النقل. ومع أن هذه المراجعة أثبتت منفعةً مستندة إلى حالة استخدام توسيع التغطية، فإن محدودية تحليل التكلفة تجعل من الصعب تحديد عائدٍ واضح على الاستثمار. ويُرجَّح أن يعتمد ذلك على البنية التحتية المتاحة حالياً في أي موقعٍ معيّن؛ ومن ثَمّ قد يتفاوت تفاوتاً كبيراً بين منشأةٍ وأخرى.`
            }
          },
          {
            type: 'paragraph',
            html: {
              en: `In a novel approach to the issue of ICU bed shortages, one group used virtual ICU (VICU) services to support patients in the postanesthesia care unit (PACU) before achieving stability for floor care or an ICU bed becoming available.<sup>24</sup> Using this strategic model, almost three-quarters of patients were able to achieve stability for the floor, with an average of 13 hours of VICU care.`,
              ar: `في مقاربةٍ مبتكرة لمشكلة نقص أسرّة العناية المشدّدة، استخدمت إحدى المجموعات خدمات العناية المشدّدة الافتراضية (VICU) لدعم المرضى في وحدة الرعاية بعد التخدير (PACU) قبل بلوغهم الاستقرار اللازم للرعاية في الجناح أو حتى يتوفّر سريرٌ في العناية المشدّدة.<sup>24</sup> وباستخدام هذا النموذج الاستراتيجي، تمكّن نحو ثلاثة أرباع المرضى من بلوغ الاستقرار للانتقال إلى الجناح، بمتوسّط 13 ساعة من رعاية العناية المشدّدة الافتراضية.`
            }
          },
          {
            type: 'paragraph',
            html: {
              en: `As part of efforts to support patient- and family-centered care during the limitations of the COVID-19 crisis, virtual technology was also used to support family interaction with ICU patients. These programs were well received by family members as a service that improved their communication with bedside caregivers and also provided an opportunity to interact with patients when visiting in person was not feasible. Family members noted that these programs could be improved upon with on-demand scheduling, more interactions with care team members, and improved technical aspects such as sound and video quality.<sup>25</sup>`,
              ar: `كجزءٍ من الجهود لدعم الرعاية المتمحورة حول المريض والعائلة خلال قيود أزمة كوفيد-19، استُخدِمت التقنية الافتراضية أيضاً لدعم تفاعل العائلة مع مرضى العناية المشدّدة. وقد لقيت هذه البرامج قبولاً جيداً من أفراد العائلة بوصفها خدمةً حسّنت تواصلهم مع مقدّمي الرعاية بجانب السرير، كما أتاحت فرصةً للتفاعل مع المرضى عندما تعذّرت الزيارة الحضورية. وأشار أفراد العائلة إلى إمكانية تحسين هذه البرامج بجدولةٍ عند الطلب، والمزيد من التفاعلات مع أعضاء فريق الرعاية، وتحسين الجوانب التقنية مثل جودة الصوت والفيديو.<sup>25</sup>`
            }
          },
          {
            type: 'table', hy: '★ الجدول 13.3 — القدرة على استخدام التطبيب بعد الجراحة',
            caption: { en: 'TABLE 13.3 — Utilization of Telehealth in the Postoperative Phase of Care', ar: 'الجدول 13.3 — استخدام التطبيب عن بُعد في الطور بعد الجراحة من الرعاية' },
            headers: [
              { en: 'Postoperative phase of care work', ar: 'عمل الطور بعد الجراحة من الرعاية' },
              { en: 'Ability to use telehealth?', ar: 'القدرة على استخدام التطبيب عن بُعد؟' }
            ],
            rows: [
              [{ en: 'Anesthesia emergence', ar: 'الإفاقة من التخدير' }, { en: 'No', ar: 'لا' }],
              [{ en: 'Recovery room care', ar: 'رعاية غرفة الإفاقة' }, { en: 'Variable<sup>a</sup>', ar: 'متغيّر<sup>a</sup>' }],
              [{ en: 'Ongoing treatment and evaluation', ar: 'العلاج والتقييم المستمرّان' }, { en: '', ar: '' }],
              [{ en: '• In the ICU', ar: '• في وحدة العناية المشدّدة' }, { en: 'Yes', ar: 'نعم' }],
              [{ en: '• On the hospital units', ar: '• في أجنحة المستشفى' }, { en: 'Yes', ar: 'نعم' }]
            ]
          },
          {
            type: 'info-box', variant: 'default',
            html: {
              en: `<sup>a</sup>Virtual ICU care has been provided in the recovery room.<br><em>ICU, Intensive care unit.</em>`,
              ar: `<sup>a</sup>قُدِّمت رعاية العناية المشدّدة الافتراضية في غرفة الإفاقة.<br><em>ICU: وحدة العناية المشدّدة.</em>`
            }
          },
          {
            type: 'table', hy: '★ الجدول 13.4 — حالات استخدام العناية المشدّدة الافتراضية',
            caption: { en: 'TABLE 13.4 — Utilization of Telehealth in Virtual Critical Care Services', ar: 'الجدول 13.4 — استخدام التطبيب عن بُعد في خدمات العناية المشدّدة الافتراضية' },
            headers: [
              { en: 'Use case', ar: 'حالة الاستخدام' },
              { en: 'Rationale', ar: 'المسوّغ' },
              { en: 'Percentage of studies', ar: 'نسبة الدراسات' },
              { en: 'Demonstrated benefits?', ar: 'منافع مُثبَتة؟' },
              { en: 'Future study opportunities', ar: 'فرص الدراسة المستقبلية' }
            ],
            rows: [
              [
                { en: 'Extending coverage', ar: 'توسيع التغطية' },
                { en: 'Address intensivist shortage, need for additional intensivist coverage, extension of intensivist resources', ar: 'معالجة نقص أطباء العناية المشدّدة، والحاجة إلى تغطيةٍ إضافية منهم، وتوسيع مواردهم' },
                { en: '52%', ar: '52%' },
                { en: 'Yes', ar: 'نعم' },
                { en: 'Transparent cost analysis', ar: 'تحليل تكلفةٍ شفّاف' }
              ],
              [
                { en: 'Improving compliance', ar: 'تحسين الالتزام' },
                { en: 'Adherence to compliance with care bundles, clinical practice guidelines, or care quality initiatives', ar: 'الالتزام بحزم الرعاية، أو إرشادات الممارسة السريرية، أو مبادرات جودة الرعاية' },
                { en: '40%', ar: '40%' },
                { en: 'Yes', ar: 'نعم' },
                { en: 'Different ICU models', ar: 'نماذج مختلفة لوحدات العناية المشدّدة' }
              ],
              [
                { en: 'Facilitating transfer', ar: 'تيسير النقل' },
                { en: 'Screening or monitoring of patients before transfer to or from an ICU', ar: 'تحرّي أو مراقبة المرضى قبل النقل إلى وحدة العناية المشدّدة أو منها' },
                { en: '8%', ar: '8%' },
                { en: 'No', ar: 'لا' },
                { en: 'Other modalities for achieving goals', ar: 'وسائط أخرى لتحقيق الأهداف' }
              ]
            ]
          },
          {
            type: 'info-box', variant: 'default',
            html: {
              en: `<em>ICU, Intensive care unit.</em>`,
              ar: `<em>ICU: وحدة العناية المشدّدة.</em>`
            }
          },
          {
            type: 'subheading', text: { en: 'Postdischarge Phase of Care', ar: 'الطور بعد الخروج من الرعاية' }
          },
          {
            type: 'paragraph', hy: '★ مراقبون افتراضيون · فندق الرعاية · المستشفى في المنزل',
            html: {
              en: `The use of telehealth in the ongoing treatment and evaluation of patients on regular hospital units has included at least three novel areas: virtual sitters for patients, the hybrid Care Hotel model, and Hospital at Home. On the postoperative floor, physical presence is required for the majority of patient care. One notable exception is the use of sitters to monitor patients who are at risk to themselves or others. Video monitoring of patients has demonstrated a reduction in patient falls in several studies, and all studies report cost savings compared with in-person one-on-one monitoring.<sup>26</sup> The studies are limited by small sample size, and better understanding of the benefits and ability to scale will be informative.`,
              ar: `شمل استخدام التطبيب عن بُعد في العلاج والتقييم المستمرّين للمرضى في أجنحة المستشفى الاعتيادية ثلاثة مجالاتٍ مُبتكَرة على الأقل: المراقبون الافتراضيون للمرضى، ونموذج فندق الرعاية الهجين (Care Hotel)، والمستشفى في المنزل (Hospital at Home). ففي الجناح بعد الجراحة، يلزم الحضور الجسدي لمعظم رعاية المريض. والاستثناء البارز هو استخدام المراقبين (sitters) لمراقبة المرضى الذين يشكّلون خطراً على أنفسهم أو على الآخرين. وقد أثبتت المراقبة بالفيديو للمرضى انخفاضاً في سقطات المرضى في عدّة دراسات، وأبلغت جميع الدراسات عن وفوراتٍ في التكلفة مقارنةً بالمراقبة الحضورية الفردية (واحد لواحد).<sup>26</sup> والدراسات محدودةٌ بصِغَر حجم العيّنة، وسيكون الفهم الأفضل للمنافع والقدرة على التوسّع مفيداً.`
            }
          },
          {
            type: 'paragraph',
            html: {
              en: `At least two models have been described for providing "inpatient care" outside of the walls of the hospital—the hybrid Care Hotel and Hospital at Home. Both use components of telehealth to assess and provide care for patients. The Care Hotel was developed at the Mayo Clinic in Florida and combined daytime in-person registered nurse (RN) monitoring of postoperative patients and 24-hour virtual RN telemonitoring in a hotel setting. Patients are provided technology for vital sign monitoring as well as a tablet with video visit capability through which they can also connect with physicians and advanced practice providers. Patients were selected based on having undergone a low-risk procedure and an active choice to participate in the program after learning about it. Overall, patients reported a positive experience and were likely to recommend it to others.<sup>27</sup>`,
              ar: `وُصِف نموذجان على الأقل لتقديم «رعاية المرضى الداخليين» خارج جدران المستشفى — فندق الرعاية الهجين والمستشفى في المنزل. ويستخدم كلاهما مكوّناتٍ من التطبيب عن بُعد لتقييم المرضى وتقديم الرعاية لهم. وقد طُوِّر فندق الرعاية في Mayo Clinic في فلوريدا، وجمع بين مراقبة حضورية نهارية للمرضى بعد الجراحة من قِبل ممرضةٍ مُسجَّلة (RN) ومراقبة افتراضية على مدار 24 ساعة من ممرضةٍ مُسجَّلة في بيئة فندقية. ويُزوَّد المرضى بتقنيةٍ لمراقبة العلامات الحيوية إضافةً إلى جهازٍ لوحي بإمكانية الزيارة المرئية يمكنهم من خلاله أيضاً التواصل مع الأطباء ومقدّمي الممارسة المتقدّمة. واختير المرضى استناداً إلى خضوعهم لإجراءٍ منخفض الخطورة واختيارهم الفعّال للمشاركة في البرنامج بعد التعرّف عليه. وإجمالاً، أبلغ المرضى عن تجربةٍ إيجابية وكانوا مَيّالين للتوصية بها للآخرين.<sup>27</sup>`
            }
          },
          {
            type: 'paragraph',
            html: {
              en: `Moving even further away from the walls of the hospital, the Hospital at Home concept has been used similar to the Care Hotel to provide an inpatient level of care in a location more comfortable for patients for over a decade. Similarly, this concept typically combines some version of in-person care (such as daily paramedic visits) with virtual physician rounding, vital sign monitoring, and a 24-hour escalation/help line. The benefits of Hospital at Home have been demonstrated in multiple studies and meta-analyses, but they had not been effectively scaled because of barriers to reimbursement and lack of standards regarding equity, quality, and safety.<sup>28</sup> The COVID-19 pandemic provided impetus for implementation and rapid scaling of such virtual strategies across many settings.<sup>29</sup> However, Hospital at Home has been primarily implemented in patients with medical diagnoses, with increasing interest in exploring its benefit for surgical patients.<sup>30</sup> A recent pilot study of 24 patients demonstrated feasibility for preoperative and postoperative patients.<sup>31</sup>`,
              ar: `وبالابتعاد أكثر عن جدران المستشفى، استُخدم مفهوم المستشفى في المنزل — على غرار فندق الرعاية — لتقديم مستوى رعاية المرضى الداخليين في موقعٍ أكثر راحةً للمرضى منذ أكثر من عقد. وبالمثل، يجمع هذا المفهوم عادةً بين صيغةٍ ما من الرعاية الحضورية (مثل زيارات المسعفين اليومية) والجولات الطبية الافتراضية، ومراقبة العلامات الحيوية، وخط تصعيد/مساعدة على مدار 24 ساعة. وقد أُثبِتت منافع المستشفى في المنزل في دراساتٍ عديدة وتحليلاتٍ تجميعية، لكنها لم تُوسَّع بفعالية بسبب عوائق السداد المالي وغياب المعايير المتعلقة بالإنصاف والجودة والأمان.<sup>28</sup> وقد وفّرت جائحة كوفيد-19 دافعاً لتطبيق هذه الاستراتيجيات الافتراضية وتوسيعها السريع عبر بيئاتٍ عديدة.<sup>29</sup> ومع ذلك، طُبِّق المستشفى في المنزل بشكلٍ رئيسي على مرضى ذوي تشاخيص باطنية، مع تزايد الاهتمام باستكشاف منفعته للمرضى الجراحيين.<sup>30</sup> وأثبتت دراسةٌ تجريبية حديثة شملت 24 مريضاً جدواه للمرضى قبل الجراحة وبعدها.<sup>31</sup>`
            }
          },
          {
            type: 'paragraph',
            html: {
              en: `Although telehealth is most commonly conceptualized as supporting patients before and after hospitalization, the previous examples provide strong evidence that with creative problem-solving, many uses may be beneficial even in the postoperative phase of care.`,
              ar: `ومع أن التطبيب عن بُعد يُتصوَّر غالباً بوصفه داعماً للمرضى قبل الاستشفاء وبعده، فإن الأمثلة السابقة تقدّم دليلاً قوياً على أنه — بحلٍّ إبداعي للمشكلات — قد تكون استخداماتٌ كثيرة مفيدة حتى في الطور بعد الجراحة من الرعاية.`
            }
          },
          {
            type: 'paragraph', hy: '★ الطور بعد الخروج هو الأكثر دراسةً في التطبيب الجراحي عن بُعد',
            html: {
              en: `The postdischarge phase of care begins when the patients are discharged from the care facility (hospital or surgery center) and ends when they have completely recovered from their surgical care.<sup>3</sup> Possibly the most studied phase of care with regard to surgical telehealth is the postdischarge phase. Numerous observational studies and a randomized controlled trial have shown equivalent safety of substituting telehealth visits for in-person visits for routine postdischarge visits, particularly in lower-risk, elective procedures.<sup>32–34</sup> Advantages to the patient for these virtual visits include less time off from work and distance traveled, with high rates of patient satisfaction with no increase in hospital resource use with regard to ED visits, observation, or inpatient admissions.<sup>35</sup> Although this was an active area of research investigation in the years before the COVID-19 pandemic, a comparison of the impact of the rapid expansion to a less stringent patient population in the setting of the pandemic demonstrated no increase in healthcare use.<sup>36</sup>`,
              ar: `يبدأ الطور بعد الخروج من الرعاية عند خروج المرضى من منشأة الرعاية (المستشفى أو مركز الجراحة) وينتهي عند تعافيهم التامّ من رعايتهم الجراحية.<sup>3</sup> ولعلّ أكثر أطوار الرعاية دراسةً فيما يخصّ التطبيب الجراحي عن بُعد هو الطور بعد الخروج. وقد أظهرت دراساتٌ رصدية عديدة وتجربةٌ معشّاة مضبوطة أماناً مكافئاً لاستبدال الزيارات الحضورية بزيارات التطبيب عن بُعد في الزيارات الروتينية بعد الخروج، لا سيما في الإجراءات الانتخابية منخفضة الخطورة.<sup>32–34</sup> وتشمل مزايا هذه الزيارات الافتراضية للمريض تقليل وقت الغياب عن العمل والمسافة المقطوعة، مع معدّلاتٍ عالية من رضا المريض دون زيادةٍ في استخدام موارد المستشفى فيما يتعلّق بزيارات الطوارئ أو الملاحظة أو القبول الداخلي.<sup>35</sup> ومع أن هذا كان مجالاً نشطاً للبحث في السنوات التي سبقت جائحة كوفيد-19، فإن مقارنةً لأثر التوسّع السريع نحو فئةٍ مرضية أقل تشدّداً في سياق الجائحة لم تُظهِر أي زيادةٍ في استخدام الرعاية الصحية.<sup>36</sup>`
            }
          },
          {
            type: 'paragraph',
            html: {
              en: `Another area of investigation is whether app-based postdischarge patient engagement applications (a subset of mobile health [mHealth] applications) can be used for patient monitoring to detect complications earlier and reduce the need for hospital resource use.<sup>37</sup> This may include remote monitoring of medication adherence, physiologic parameters, and images of wound healing. Identification of patients whose postoperative healing is not following the expected trajectory may prompt surgical or other teams to schedule an urgent outpatient visit and coordinate outpatient management resources when available. Extensive heterogeneity exists in these applications because they have been developed by vendors of electronic health records, stand-alone startups, and individual institutions. Well-controlled studies examining the effectiveness of patient engagement applications for improving patient engagement, activation, outcomes, and satisfaction are nascent.<sup>38</sup> Several observational studies suggest that mHealth applications can decrease hospital resource use such as length of stay and readmission. These applications also create an opportunity to collect patient reporting outcomes at multiple time points in the recovery process.<sup>39,40</sup> When paired with wearables and smart devices, patient physiologic data can also be collected in greater quantities and at more time points than would be otherwise feasible.`,
              ar: `مجالٌ آخر للبحث هو ما إذا كانت تطبيقات إشراك المريض بعد الخروج القائمة على التطبيقات (وهي مجموعةٌ فرعية من تطبيقات الصحة النقّالة [mHealth]) يمكن استخدامها لمراقبة المريض بهدف كشف المضاعفات مبكّراً وتقليل الحاجة إلى استخدام موارد المستشفى.<sup>37</sup> وقد يشمل ذلك المراقبة عن بُعد للالتزام الدوائي، والمعايير الفيزيولوجية، وصور التئام الجرح. وتحديد المرضى الذين لا يسير التئامهم بعد الجراحة وفق المسار المتوقَّع قد يدفع الفرق الجراحية أو غيرها إلى جدولة زيارةٍ خارجية عاجلة وتنسيق موارد التدبير الخارجي عند توفّرها. وتوجد تباينيةٌ واسعة في هذه التطبيقات لأنها طُوِّرت من قِبل بائعي السجلات الصحية الإلكترونية، وشركاتٍ ناشئة مستقلة، ومؤسساتٍ فردية. والدراسات جيدة الضبط التي تفحص فعالية تطبيقات إشراك المريض في تحسين إشراكه وتفعيله ومُخرَجاته ورضاه لا تزال ناشئة.<sup>38</sup> وتشير عدّة دراساتٍ رصدية إلى أن تطبيقات الصحة النقّالة يمكن أن تقلّل استخدام موارد المستشفى مثل مدة الإقامة وإعادة القبول. كما تتيح هذه التطبيقات فرصةً لجمع المُخرَجات المُبلَّغ عنها من المريض في نقاطٍ زمنية متعددة خلال عملية التعافي.<sup>39,40</sup> وعند اقترانها بالأجهزة القابلة للارتداء والأجهزة الذكية، يمكن أيضاً جمع البيانات الفيزيولوجية للمريض بكمياتٍ أكبر وفي نقاطٍ زمنية أكثر مما هو ممكنٌ بخلاف ذلك.`
            }
          },
          {
            type: 'paragraph',
            html: {
              en: `Beyond the routine postdischarge clinic visit and active patient monitoring, telehealth applications can also be useful for providing "as-needed" education and a platform for communicating with the surgical team with questions or concerns that arise. Traditionally, patient education is provided in multiple ways—typically including a verbal review with the surgical team, verbal review with the discharging nurse, and written instructions in a discharge document (often referred to as an after visit summary). At these times, the postoperative course of the patient remains largely unknown, and so efforts are made to cover a wide range of common topics that may or may not arise for that particular patient. Mobile applications offer the option to have this educational information available in an electronic format that is available to patients in a variety of methods—they can be assigned to review on particular days or be found by the patient using a search tool for their current symptoms. For example, narcotic-related constipation can be one cause for postoperative pain and even visits to an ED. If patients are asked specific questions about their recent bowel movements, education about constipation can be presented or not, depending on the patient responses. This may offer the opportunity to streamline the education for the patient and deliver information in an as-needed, digestible format. Though educational resources can be quite effective at answering the most common questions, there is always the possibility of the patient having concerns that are not fully addressed. Using secure messaging on an electronic platform likely allows for more efficient review and triage than traditional phone calls, which require both parties to be available for a conversation at the same time.`,
              ar: `إلى جانب الزيارة العيادية الروتينية بعد الخروج والمراقبة الفعّالة للمريض، يمكن أن تكون تطبيقات التطبيب عن بُعد مفيدة أيضاً لتقديم تثقيفٍ «عند الحاجة» ومنصّةٍ للتواصل مع الفريق الجراحي بشأن ما ينشأ من أسئلةٍ أو مخاوف. وتقليدياً، يُقدَّم تثقيف المريض بطرقٍ متعددة — تشمل عادةً مراجعةً شفهية مع الفريق الجراحي، ومراجعةً شفهية مع ممرضة الخروج، وتعليماتٍ مكتوبة في وثيقة الخروج (التي يُشار إليها غالباً بمُلخَّص ما بعد الزيارة). وفي تلك الأوقات، يبقى مسار المريض بعد الجراحة مجهولاً إلى حدٍّ كبير، ولذلك تُبذَل جهودٌ لتغطية مجموعةٍ واسعة من المواضيع الشائعة التي قد تنشأ أو لا تنشأ لذلك المريض بعينه. وتتيح التطبيقات النقّالة خيار توفّر هذه المعلومات التثقيفية بصيغةٍ إلكترونية متاحة للمرضى بطرقٍ متنوعة — إذ يمكن تكليفهم بمراجعتها في أيامٍ محددة أو يجدها المريض باستخدام أداة بحثٍ عن أعراضه الحالية. فعلى سبيل المثال، يمكن أن يكون الإمساك المرتبط بالمخدّرات أحد أسباب الألم بعد الجراحة بل وزيارات الطوارئ. وإذا سُئل المرضى أسئلةً محددة عن حركاتهم المعوية الأخيرة، فيمكن عرض التثقيف حول الإمساك أو عدم عرضه تبعاً لإجابات المريض. وقد يتيح ذلك فرصةً لتبسيط التثقيف للمريض وتقديم المعلومات بصيغةٍ عند الحاجة وسهلة الاستيعاب. ومع أن الموارد التثقيفية يمكن أن تكون فعّالة جداً في الإجابة عن الأسئلة الأكثر شيوعاً، يبقى دائماً احتمال أن تكون لدى المريض مخاوف لم تُعالَج بالكامل. ويُرجَّح أن استخدام المراسلة الآمنة عبر منصّةٍ إلكترونية يتيح مراجعةً وفرزاً أكثر كفاءةً من المكالمات الهاتفية التقليدية التي تتطلّب توفّر الطرفين لمحادثةٍ في الوقت نفسه.`
            }
          },
          {
            type: 'paragraph',
            html: {
              en: `It is important, as noted in the prehospital phase, to acknowledge that many applications are designed to encompass the entire surgical episode of care across one or more phases. The design of a telehealth complement to each traditional surgical phase must be tailored to individual institutional practices and should involve multiple stakeholders, including patients and caregivers. In a recent qualitative study examining patient and caregiver feedback in the design of an mHealth tool for total hip replacement, participants noted that push messaging should be used only to convey urgent information and solicit immediately necessary information.<sup>41</sup> Less urgent communication could be sent via an application accessible on demand or via email. Patients also noted that actionable information should be included in the body of the text rather than referring the patient to another resource. Lastly, as hospital processes and patient care pathways evolve, there should be a systematic way of ensuring that mHealth applications are updated in a regular, timely fashion.`,
              ar: `من المهم — كما أُشير في الطور قبل المستشفى — الإقرار بأن كثيراً من التطبيقات مُصمَّمة لتشمل حلقة الرعاية الجراحية بأكملها عبر طورٍ واحد أو أكثر. ويجب أن يُصمَّم المُكمِّل التطبيبي عن بُعد لكل طورٍ جراحي تقليدي بما يلائم ممارسات كل مؤسسة، وينبغي أن يشمل أصحاب مصلحةٍ متعددين، بمن فيهم المرضى ومقدّمو الرعاية. وفي دراسةٍ نوعية حديثة فحصت ملاحظات المرضى ومقدّمي الرعاية في تصميم أداة صحةٍ نقّالة لاستبدال الورك الكامل، أشار المشاركون إلى أن الرسائل الدافعة (push messaging) ينبغي ألّا تُستخدَم إلا لنقل المعلومات العاجلة وطلب المعلومات الضرورية فوراً.<sup>41</sup> أما التواصل الأقل إلحاحاً فيمكن إرساله عبر تطبيقٍ يُتاح عند الطلب أو عبر البريد الإلكتروني. وأشار المرضى أيضاً إلى ضرورة تضمين المعلومات القابلة للتنفيذ في متن النص بدلاً من إحالة المريض إلى موردٍ آخر. وأخيراً، مع تطوّر عمليات المستشفى ومسارات رعاية المرضى، ينبغي وجود طريقةٍ منهجية لضمان تحديث تطبيقات الصحة النقّالة بشكلٍ منتظم وفي الوقت المناسب.`
            }
          },
          {
            type: 'paragraph',
            html: {
              en: `One additional challenge of telehealth across all phases of care is the potential for technology barriers and challenges for patients. In a qualitative analysis of patient experience comparing in-person to virtual postdischarge visits after low-risk surgeries, patients were noted to value quality of care, efficiency, and convenience in both settings, with the barriers being different for the two options.<sup>42</sup> As discussed further later, usability and impact on disparities are areas for future research.`,
              ar: `من التحديات الإضافية للتطبيب عن بُعد عبر جميع أطوار الرعاية احتمال وجود حواجز وتحدياتٍ تقنية أمام المرضى. ففي تحليلٍ نوعي لتجربة المريض قارن بين الزيارات الحضورية والافتراضية بعد الخروج عقب الجراحات منخفضة الخطورة، لُوحِظ أن المرضى يُقدِّرون جودة الرعاية والكفاءة والملاءمة في كلتا البيئتين، مع اختلاف الحواجز بين الخيارين.<sup>42</sup> وكما سيُناقَش لاحقاً، فإن قابلية الاستخدام والأثر في الفوارق هما مجالان للبحث المستقبلي.`
            }
          },
          {
            type: 'table', hy: '★ الجدول 13.5 — التطبيب بعد الخروج (كلها «نعم»)',
            caption: { en: 'TABLE 13.5 — Utilization of Telehealth in the Postdischarge Phase of Care', ar: 'الجدول 13.5 — استخدام التطبيب عن بُعد في الطور بعد الخروج من الرعاية' },
            headers: [
              { en: 'Postdischarge phase of care work', ar: 'عمل الطور بعد الخروج من الرعاية' },
              { en: 'Ability to use telehealth?', ar: 'القدرة على استخدام التطبيب عن بُعد؟' }
            ],
            rows: [
              [{ en: 'Multidisciplinary coordination of care', ar: 'تنسيق الرعاية متعدّد الاختصاصات' }, { en: 'Yes', ar: 'نعم' }],
              [{ en: 'Postoperative assessments', ar: 'التقييمات بعد الجراحة' }, { en: 'Yes', ar: 'نعم' }],
              [{ en: 'Rehabilitation', ar: 'إعادة التأهيل' }, { en: 'Yes', ar: 'نعم' }],
              [{ en: 'Medication/treatment adherence', ar: 'الالتزام بالدواء/العلاج' }, { en: 'Yes', ar: 'نعم' }],
              [{ en: 'Collection of patient-reported outcomes', ar: 'جمع المُخرَجات المُبلَّغ عنها من المريض' }, { en: 'Yes', ar: 'نعم' }]
            ]
          }
        ]
      },

      /* ===================== 5) HEALTH POLICY, REIMBURSEMENT, EQUITY ===================== */
      {
        id: 'policy',
        title: { en: 'Health Policy, Reimbursement, and Health Equity', ar: 'السياسة الصحية والسداد المالي والإنصاف الصحي' },
        intro: { en: 'Evolving CMS reimbursement codes (E&M, RPM, RTM, interprofessional consultation), health equity barriers, and gaps in coding.', ar: 'رموز السداد المتطوّرة لـ CMS (التقييم والتدبير، المراقبة الفيزيولوجية عن بُعد، المراقبة العلاجية عن بُعد، الاستشارة بين المهنيين)، وحواجز الإنصاف الصحي، والثغرات في الترميز.' },
        blocks: [
          {
            type: 'paragraph', hy: '★ تطوّر سياسات السداد بعد كوفيد-19',
            html: {
              en: `Reimbursement for telehealth continues to evolve as the COVID-19 pandemic comes to a close. Policies that were rapidly expanded on a temporary basis must now be codified permanently or be phased out. As of spring 2023, all 50 states retain Medicaid coverage for synchronic live video visits, 36 cover audio-only visits, 34 states cover remote patient monitoring, and 28 states cover asynchronous store-and-forward visits. There remains a jumble of rules regarding eligibility with regard to originating site (home, work, school, clinic, hospital) and provider types (with expansion to physical therapy and speech pathology services in some states). With regard to private payers, 24 states now mandate telehealth reimbursement parity, meaning that telehealth visits must be reimbursed at the same level-for-level service as an in-person visit. The number of states with this requirement has been stable in the past year. Ongoing updates to state-by-state telemedicine reimbursement coverage can be found at the Center for Connected Health (www.cchpca.org).`,
              ar: `يستمرّ السداد المالي للتطبيب عن بُعد في التطوّر مع اقتراب جائحة كوفيد-19 من نهايتها. فالسياسات التي وُسِّعت بسرعة على أساسٍ مؤقت يجب الآن إما تقنينها دائماً أو إلغاؤها تدريجياً. واعتباراً من ربيع 2023، تُبقي جميع الولايات الخمسين على تغطية Medicaid للزيارات المرئية الحيّة المتزامنة، وتغطّي 36 ولاية الزيارات الصوتية فقط، وتغطّي 34 ولاية مراقبة المريض عن بُعد، وتغطّي 28 ولاية الزيارات غير المتزامنة بنمط «الخزن والإرسال» (store-and-forward). ولا تزال هناك خلطةٌ من القواعد بشأن الأهلية فيما يتعلّق بموقع المنشأ (المنزل، العمل، المدرسة، العيادة، المستشفى) وأنواع المقدّمين (مع توسّعٍ ليشمل خدمات العلاج الفيزيائي وأمراض النطق في بعض الولايات). وفيما يخصّ الدافعين من القطاع الخاص، تفرض 24 ولاية الآن تكافؤ السداد للتطبيب عن بُعد، أي أنه يجب سداد زيارات التطبيب عن بُعد بالمستوى نفسه لخدمةٍ مماثلة للزيارة الحضورية. وقد ظلّ عدد الولايات التي تطبّق هذا الاشتراط ثابتاً في العام الماضي. ويمكن إيجاد التحديثات المستمرة لتغطية السداد للتطبيب عن بُعد ولايةً بولاية في Center for Connected Health (www.cchpca.org).`
            }
          },
          {
            type: 'paragraph',
            html: {
              en: `This section will focus on Centers for Medicare and Medicaid Services (CMS) guidelines for telehealth. Telehealth reimbursement requirements for specific commercial payers may have additional requirements. This section starts with a short review of evaluation and management Current Procedural Terminology (CPT) codes that are likely familiar to many surgeons. A more substantial portion of the review will be dedicated to newer and evolving codes in remote physiologic monitoring, remote therapeutic monitoring, and interprofessional consultation and how they may be applicable to surgical practices.`,
              ar: `سيركّز هذا القسم على إرشادات مراكز خدمات Medicare وMedicaid (CMS) للتطبيب عن بُعد. وقد تكون لمتطلبات سداد التطبيب عن بُعد لدى دافعين تجاريين محددين متطلباتٌ إضافية. ويبدأ هذا القسم بمراجعةٍ قصيرة لرموز المصطلحات الإجرائية الحالية (CPT) الخاصة بالتقييم والتدبير، والمألوفة على الأرجح لكثيرٍ من الجرّاحين. وسيُخصَّص جزءٌ أكبر من المراجعة للرموز الأحدث والمتطوّرة في المراقبة الفيزيولوجية عن بُعد، والمراقبة العلاجية عن بُعد، والاستشارة بين المهنيين، وكيف يمكن أن تنطبق على الممارسات الجراحية.`
            }
          },
          {
            type: 'subheading', text: { en: 'Synchronous/Real-Time Audio-Video Visits Requiring Face-to-Face Interaction With Patients', ar: 'الزيارات الصوتية-المرئية المتزامنة/الآنية التي تتطلّب تفاعلاً وجهاً لوجه مع المرضى' }
          },
          {
            type: 'table',
            caption: { en: 'Synchronous Audio-Video Visit Codes', ar: 'رموز الزيارات الصوتية-المرئية المتزامنة' },
            headers: [
              { en: 'Code', ar: 'الرمز' },
              { en: 'Description', ar: 'الوصف' }
            ],
            rows: [
              [{ en: '99202–99205', ar: '99202–99205' }, { en: 'Telehealth visits for the evaluation and management (E&M) of a new patient.', ar: 'زيارات التطبيب عن بُعد لتقييم وتدبير (E&M) مريضٍ جديد.' }],
              [{ en: '99211–99215', ar: '99211–99215' }, { en: 'Telehealth visits for the evaluation and management of an established patient.', ar: 'زيارات التطبيب عن بُعد لتقييم وتدبير مريضٍ مُتابَع (مُسجَّل سابقاً).' }]
            ]
          },
          {
            type: 'info-box', variant: 'default',
            html: {
              en: `These sets of codes require "place of service" modifiers, which vary by payer.`,
              ar: `تتطلّب هذه المجموعات من الرموز مُعدِّلات «مكان الخدمة» (place of service)، التي تتفاوت بحسب الدافع.`
            }
          },
          {
            type: 'subheading', text: { en: 'Audio-Only Telephone Communications', ar: 'الاتصالات الهاتفية الصوتية فقط' }
          },
          {
            type: 'table',
            caption: { en: 'Audio-Only Telephone Codes', ar: 'رموز الهاتف الصوتي فقط' },
            headers: [
              { en: 'Code', ar: 'الرمز' },
              { en: 'Description', ar: 'الوصف' }
            ],
            rows: [
              [{ en: '99441–99443', ar: '99441–99443' }, { en: 'Evaluation and management services provided to an established patient unrelated to an E&M service provided within the last 7 days and will not lead to an E&M service within the next 24 hours.', ar: 'خدمات تقييم وتدبير تُقدَّم لمريضٍ مُتابَع، غير مرتبطة بخدمة تقييم وتدبير قُدِّمت خلال الأيام الـ 7 الماضية ولن تؤدّي إلى خدمة تقييم وتدبير خلال الـ 24 ساعة القادمة.' }]
            ]
          },
          {
            type: 'subheading', text: { en: 'E-Visits Not Requiring Face-to-Face Interaction With Patients (e.g., App-Based Messages or Portal-Based Messages)', ar: 'الزيارات الإلكترونية التي لا تتطلّب تفاعلاً وجهاً لوجه مع المرضى (مثل الرسائل عبر التطبيقات أو عبر البوابة الإلكترونية)' }
          },
          {
            type: 'table',
            caption: { en: 'E-Visit Codes', ar: 'رموز الزيارات الإلكترونية' },
            headers: [
              { en: 'Code', ar: 'الرمز' },
              { en: 'Description', ar: 'الوصف' }
            ],
            rows: [
              [{ en: '99421–99423', ar: '99421–99423' }, { en: 'For established patients. These codes are billed by cumulative time over 7-day periods.', ar: 'للمرضى المُتابَعين. تُفوتَر هذه الرموز حسب الوقت التراكمي على مدى فتراتٍ من 7 أيام.' }]
            ]
          },
          {
            type: 'subheading', text: { en: 'Virtual Check-Ins', ar: 'التفقّدات الافتراضية (Virtual Check-Ins)' }
          },
          {
            type: 'table',
            caption: { en: 'Virtual Check-In Codes', ar: 'رموز التفقّد الافتراضي' },
            headers: [
              { en: 'Code', ar: 'الرمز' },
              { en: 'Description', ar: 'الوصف' }
            ],
            rows: [
              [
                { en: 'G2010', ar: 'G2010' },
                { en: 'Review and recommendations originating from recorded video or images (store and forward) submitted by a patient, unrelated to an E&M service provided in the past 7 days. Physicians must review and respond within 24 hours. If the images or video are concerning enough to warrant an E&M visit within 24 hours or soonest available visit, then this code cannot be billed.', ar: 'مراجعةٌ وتوصياتٌ ناشئة عن فيديو أو صورٍ مُسجَّلة (خزن وإرسال) يُرسِلها المريض، غير مرتبطة بخدمة تقييم وتدبير قُدِّمت في الأيام الـ 7 الماضية. ويجب على الأطباء المراجعة والردّ خلال 24 ساعة. وإذا كانت الصور أو الفيديو مقلقة بما يكفي لتستدعي زيارة تقييم وتدبير خلال 24 ساعة أو في أقرب زيارةٍ متاحة، فلا يمكن فوترة هذا الرمز.' }
              ],
              [
                { en: 'G2012', ar: 'G2012' },
                { en: 'Brief communication originating from a patient. Physicians can respond by telephone, audio/video, secure text messaging, email, or patient portal.', ar: 'تواصلٌ موجز ناشئ عن المريض. ويمكن للأطباء الردّ عبر الهاتف، أو الصوت/الفيديو، أو الرسائل النصية الآمنة، أو البريد الإلكتروني، أو بوابة المريض.' }
              ]
            ]
          },
          {
            type: 'subheading', text: { en: 'Remote Physiologic Monitoring', ar: 'المراقبة الفيزيولوجية عن بُعد (Remote Physiologic Monitoring)' }
          },
          {
            type: 'paragraph', hy: '★ المراقبة الفيزيولوجية عن بُعد — تطبيقها في التأهيل المسبق',
            html: {
              en: `There is currently no stand-alone CMS reimbursement for specific patient education or patient engagement applications—though depending on pathway configuration within the digital engagement applications, some preexisting codes for remote patient monitoring may apply if a monitoring device is paired with the engagement application. Current codes exist for remote monitoring of physiologic data such as weight, blood pressure, pulse oximetry, and/or respiratory flow rate using a digitally connected device. These codes may be relevant to patients participating in a digitally enhanced prehabilitation program before surgery.<sup>43</sup> For example, surgeons or their designated nonphysician providers may place a patient on a supervised walking and weight loss program before surgery and use a digital scale to transmit daily weights for monitoring, allowing providers to advise on patient progress over the course of a month, in which case 99091 would be applicable. If review and advice is delegated to a nurse (or a medical assistant in some states), 99457 would be applicable. Another example could be a thoracic surgeon placing a patient on a prehabilitation program in anticipation of anatomic lung resection for lung cancer. The patient is given a remote digitally enabled spirometer and instructed on its use. The surgeon or delegated nonphysician provider would be able to provide monitoring and advice on the prehabilitation program using the spirometer data.`,
              ar: `لا يوجد حالياً سدادٌ مستقل من CMS لتطبيقاتٍ محددة لتثقيف المريض أو إشراكه — وإن كان، تبعاً لتهيئة المسار ضمن تطبيقات الإشراك الرقمية، قد تنطبق بعض الرموز الموجودة سلفاً لمراقبة المريض عن بُعد إذا اقتُرِن جهاز مراقبةٍ بتطبيق الإشراك. وتوجد رموزٌ حالية للمراقبة عن بُعد للبيانات الفيزيولوجية مثل الوزن، وضغط الدم، وقياس التأكسج النبضي، و/أو معدّل الجريان التنفّسي باستخدام جهازٍ متصل رقمياً. وقد تكون هذه الرموز ذات صلةٍ بالمرضى المشاركين في برنامج تأهيلٍ مسبق مُعزَّز رقمياً قبل الجراحة.<sup>43</sup> فعلى سبيل المثال، قد يضع الجرّاحون أو مقدّمو الرعاية غير الأطباء المعيَّنون من قِبلهم مريضاً على برنامج مشيٍ مُراقَب وإنقاص وزنٍ قبل الجراحة، ويستخدمون ميزاناً رقمياً لإرسال الأوزان اليومية للمراقبة، مما يتيح للمقدّمين تقديم المشورة بشأن تقدّم المريض على مدى شهر، وفي هذه الحالة يكون الرمز 99091 منطبقاً. وإذا فُوِّضت المراجعة والمشورة إلى ممرضةٍ (أو مساعدٍ طبي في بعض الولايات)، يكون الرمز 99457 منطبقاً. ومثالٌ آخر قد يكون جرّاح صدرٍ يضع مريضاً على برنامج تأهيلٍ مسبق تحسّباً لاستئصال رئةٍ تشريحي لسرطان الرئة. ويُعطى المريض مقياس تنفّسٍ (spirometer) مُمكَّناً رقمياً عن بُعد ويُوجَّه إلى كيفية استخدامه. ويستطيع الجرّاح أو مقدّم الرعاية غير الطبيب المفوَّض تقديم المراقبة والمشورة بشأن برنامج التأهيل المسبق باستخدام بيانات مقياس التنفّس.`
            }
          },
          {
            type: 'table',
            caption: { en: 'Remote Physiologic Monitoring Codes', ar: 'رموز المراقبة الفيزيولوجية عن بُعد' },
            headers: [
              { en: 'Code', ar: 'الرمز' },
              { en: 'Description', ar: 'الوصف' }
            ],
            rows: [
              [
                { en: '99091', ar: '99091' },
                { en: 'Collection and interpretation of physiologic data (e.g., ECG, blood pressure, glucose monitoring) digitally stored and/or transmitted by the patient and/or caregiver to the physician or other qualified healthcare professional, qualified by education, training, and licensure/regulation (when applicable), requiring a minimum of 30 minutes of time, each 30 days.', ar: 'جمع وتفسير البيانات الفيزيولوجية (مثل تخطيط القلب، وضغط الدم، ومراقبة الغلوكوز) المخزَّنة و/أو المُرسَلة رقمياً من المريض و/أو مقدّم الرعاية إلى الطبيب أو مهنيٍّ صحي مؤهَّل آخر، مؤهَّلٍ بالتعليم والتدريب والترخيص/التنظيم (عند الانطباق)، ويتطلّب 30 دقيقة على الأقل من الوقت، كل 30 يوماً.' }
              ],
              [
                { en: '99453', ar: '99453' },
                { en: 'Remote monitoring of physiologic parameter(s) (e.g., weight, blood pressure, pulse oximetry, respiratory flow rate), initial; setup and patient education on use of equipment. (Initial setup and patient education of monitoring equipment.)', ar: 'المراقبة عن بُعد للمعيار (المعايير) الفيزيولوجية (مثل الوزن، وضغط الدم، وقياس التأكسج النبضي، ومعدّل الجريان التنفّسي)، أولي؛ الإعداد وتثقيف المريض على استخدام الأجهزة. (الإعداد الأولي وتثقيف المريض على أجهزة المراقبة.)' }
              ],
              [
                { en: '99454', ar: '99454' },
                { en: 'Device(s) supply with daily recording(s) or programmed alert(s) transmission, each 30 days. (Initial collection, transmission, and report/summary services to the clinician managing the patient.)', ar: 'تزويد الجهاز (الأجهزة) مع تسجيلٍ يومي أو إرسال تنبيهاتٍ مُبرمَجة، كل 30 يوماً. (الجمع والإرسال الأوّليان وخدمات التقرير/المُلخَّص للطبيب المُدبِّر للمريض.)' }
              ],
              [
                { en: '99457', ar: '99457' },
                { en: 'Remote physiologic monitoring treatment management services, 20 minutes or more of clinical staff/physician/other qualified healthcare professional time in a calendar month requiring interactive communication with the patient/caregiver during the month. (Interpretation of the received data and interaction with patient on a treatment plan by a clinician.)', ar: 'خدمات تدبير علاج المراقبة الفيزيولوجية عن بُعد، 20 دقيقة أو أكثر من وقت الكادر السريري/الطبيب/مهنيٍّ صحي مؤهَّل آخر في الشهر التقويمي، وتتطلّب تواصلاً تفاعلياً مع المريض/مقدّم الرعاية خلال الشهر. (تفسير البيانات المُستقبَلة والتفاعل مع المريض بشأن خطة علاجٍ من قِبل طبيبٍ سريري.)' }
              ],
              [
                { en: '99458', ar: '99458' },
                { en: 'Remote physiologic monitoring treatment management services, additional 20 minutes or more of clinical staff/physician/other qualified healthcare professional time in a calendar month requiring interactive communication with the patient/caregiver during the month.', ar: 'خدمات تدبير علاج المراقبة الفيزيولوجية عن بُعد، 20 دقيقة إضافية أو أكثر من وقت الكادر السريري/الطبيب/مهنيٍّ صحي مؤهَّل آخر في الشهر التقويمي، وتتطلّب تواصلاً تفاعلياً مع المريض/مقدّم الرعاية خلال الشهر.' }
              ]
            ]
          },
          {
            type: 'subheading', text: { en: 'Remote Therapeutic Monitoring', ar: 'المراقبة العلاجية عن بُعد (Remote Therapeutic Monitoring)' }
          },
          {
            type: 'paragraph',
            html: {
              en: `Remote therapeutic monitoring codes have been approved for respiratory and musculoskeletal conditions with the intention to expand the code list to encompass other body systems. These codes differ from the remote physiologic monitoring codes in that a physiologic monitoring device (blood pressure cuff, heart rate monitor, digital thermometer, digital scale, pulse oximeter, glucometer, spirometer) can also be used but is not required. Examples of remote therapeutic monitoring include monitoring medication adherence, pain levels during at-home physical therapy, and the need for rescue medications for people with asthma in which the patient enters self-reported data into a device or application designated as a medical device.<sup>43</sup> Again, relevant applications of these codes in the surgical setting would include prehabilitation in preparation for surgery. For example, before surgery, the surgeon places the patient on a smoking cessation program, and the patient self-reports their progress in an appropriate application.`,
              ar: `أُقِرّت رموز المراقبة العلاجية عن بُعد للحالات التنفّسية والعضلية الهيكلية بنيّة توسيع قائمة الرموز لتشمل أجهزة الجسم الأخرى. وتختلف هذه الرموز عن رموز المراقبة الفيزيولوجية عن بُعد في أن جهاز المراقبة الفيزيولوجي (كُمّ ضغط الدم، مرقاب معدّل القلب، الميزان الحراري الرقمي، الميزان الرقمي، مقياس التأكسج النبضي، مقياس الغلوكوز، مقياس التنفّس) يمكن أيضاً استخدامه لكنه غير مطلوب. وتشمل أمثلة المراقبة العلاجية عن بُعد مراقبة الالتزام الدوائي، ومستويات الألم أثناء العلاج الفيزيائي المنزلي، والحاجة إلى الأدوية الإسعافية لمرضى الربو، حيث يُدخِل المريض بياناتٍ مُبلَّغة ذاتياً في جهازٍ أو تطبيقٍ مُصنَّف كجهازٍ طبي.<sup>43</sup> ومرةً أخرى، تشمل التطبيقات ذات الصلة لهذه الرموز في الإطار الجراحي التأهيل المسبق استعداداً للجراحة. فعلى سبيل المثال، قبل الجراحة، يضع الجرّاح المريض على برنامج إقلاعٍ عن التدخين، ويُبلِّغ المريض ذاتياً عن تقدّمه في تطبيقٍ مناسب.`
            }
          },
          {
            type: 'table',
            caption: { en: 'Remote Therapeutic Monitoring Codes', ar: 'رموز المراقبة العلاجية عن بُعد' },
            headers: [
              { en: 'Code', ar: 'الرمز' },
              { en: 'Description', ar: 'الوصف' }
            ],
            rows: [
              [
                { en: '98975', ar: '98975' },
                { en: 'Remote therapeutic monitoring (e.g., respiratory system status, musculoskeletal system status, therapy adherence, therapy response); initial setup and patient education on use of equipment', ar: 'المراقبة العلاجية عن بُعد (مثل حالة الجهاز التنفّسي، وحالة الجهاز العضلي الهيكلي، والالتزام بالعلاج، والاستجابة للعلاج)؛ الإعداد الأولي وتثقيف المريض على استخدام الأجهزة' }
              ],
              [
                { en: '98976', ar: '98976' },
                { en: 'Remote therapeutic monitoring (e.g., respiratory system status, musculoskeletal system status, therapy adherence, therapy response); device(s) supply with scheduled (e.g., daily) recording(s) and/or programmed alert(s) transmission to monitor respiratory system, each 30 days', ar: 'المراقبة العلاجية عن بُعد (مثل حالة الجهاز التنفّسي، وحالة الجهاز العضلي الهيكلي، والالتزام بالعلاج، والاستجابة للعلاج)؛ تزويد الجهاز (الأجهزة) مع تسجيلٍ مُجدوَل (مثل يومي) و/أو إرسال تنبيهاتٍ مُبرمَجة لمراقبة الجهاز التنفّسي، كل 30 يوماً' }
              ],
              [
                { en: '98977', ar: '98977' },
                { en: 'Remote therapeutic monitoring (e.g., respiratory system status, musculoskeletal system status, therapy adherence, therapy response); device(s) supply with scheduled (e.g., daily) recording(s) and/or programmed alert(s) transmission to monitor musculoskeletal system, each 30 days', ar: 'المراقبة العلاجية عن بُعد (مثل حالة الجهاز التنفّسي، وحالة الجهاز العضلي الهيكلي، والالتزام بالعلاج، والاستجابة للعلاج)؛ تزويد الجهاز (الأجهزة) مع تسجيلٍ مُجدوَل (مثل يومي) و/أو إرسال تنبيهاتٍ مُبرمَجة لمراقبة الجهاز العضلي الهيكلي، كل 30 يوماً' }
              ],
              [
                { en: '98980', ar: '98980' },
                { en: 'Remote therapeutic monitoring treatment management services, physician/other qualified healthcare professional time in a calendar month requiring at least one interactive communication with the patient/caregiver during the calendar month; first 20 minutes', ar: 'خدمات تدبير علاج المراقبة العلاجية عن بُعد، وقت الطبيب/مهنيٍّ صحي مؤهَّل آخر في الشهر التقويمي، ويتطلّب تواصلاً تفاعلياً واحداً على الأقل مع المريض/مقدّم الرعاية خلال الشهر التقويمي؛ أول 20 دقيقة' }
              ],
              [
                { en: '98981', ar: '98981' },
                { en: 'Remote therapeutic monitoring treatment management services, physician/other qualified healthcare professional time in a calendar month requiring at least one interactive communication with the patient/caregiver during the calendar month; each additional 20 minutes (list separately in addition to code for primary procedure)', ar: 'خدمات تدبير علاج المراقبة العلاجية عن بُعد، وقت الطبيب/مهنيٍّ صحي مؤهَّل آخر في الشهر التقويمي، ويتطلّب تواصلاً تفاعلياً واحداً على الأقل مع المريض/مقدّم الرعاية خلال الشهر التقويمي؛ كل 20 دقيقة إضافية (تُدرَج بشكلٍ منفصل إضافةً إلى رمز الإجراء الرئيسي)' }
              ]
            ]
          },
          {
            type: 'subheading', text: { en: 'Interprofessional Consultation', ar: 'الاستشارة بين المهنيين (Interprofessional Consultation)' }
          },
          {
            type: 'paragraph', hy: '★ رموز الاستشارة بين المهنيين — تحديد الحاجة للنقل/الاستشارة الجراحية',
            html: {
              en: `These codes are applicable when a consultant's services are required when the consultant does not directly interact with the patient. The consultant performs telephone, Internet, or electronic health records review (e.g., imaging, laboratory values, pathology results) and communicates advice on management back to the treating physician, who has had a face-to-face interaction with the patient. If the advice is adequate so that it does not lead to a consult visit between the consulting physician and the patient, these codes can be used.`,
              ar: `تنطبق هذه الرموز عندما تكون خدمات المستشار مطلوبة دون أن يتفاعل المستشار مباشرةً مع المريض. ويُجري المستشار مراجعةً عبر الهاتف أو الإنترنت أو السجلات الصحية الإلكترونية (مثل التصوير، والقيم المخبرية، ونتائج علم الأمراض) ويُبلِّغ بمشورته بشأن التدبير إلى الطبيب المُعالِج الذي أجرى تفاعلاً وجهاً لوجه مع المريض. وإذا كانت المشورة كافيةً بحيث لا تؤدّي إلى زيارة استشارةٍ بين الطبيب المستشار والمريض، فيمكن استخدام هذه الرموز.`
            }
          },
          {
            type: 'paragraph',
            html: {
              en: `An application of this code in surgical practice could be determining the need for transfer and surgical consultation. For example, an emergency room physician from a free-standing emergency room could consult a surgeon taking call at a hospital on the necessity of transferring a patient for further workup for abdominal pain. The consulting surgeon could review the patient's electronic medical record for vital signs, imaging, and laboratory values and discuss the patient's physical examination with the requesting physician. If a transfer is not warranted, both the requesting physician and the consulting surgeon could use interprofessional consultation codes. Another application of these codes may be the virtual review of a wound to determine whether local wound care is sufficient or transfer for surgical debridement is necessary. The specific code most appropriate to the situation depends on the time spent in review of information and the mode and time spent communicating recommendations back to the requesting physician.<sup>44</sup>`,
              ar: `أحد تطبيقات هذا الرمز في الممارسة الجراحية قد يكون تحديد الحاجة إلى النقل والاستشارة الجراحية. فعلى سبيل المثال، يمكن لطبيب طوارئ من قسم طوارئ مستقل أن يستشير جرّاحاً مناوباً في مستشفى بشأن ضرورة نقل مريضٍ لمزيدٍ من الاستقصاء لألمٍ بطني. ويستطيع الجرّاح المستشار مراجعة السجل الطبي الإلكتروني للمريض بحثاً عن العلامات الحيوية والتصوير والقيم المخبرية، ومناقشة الفحص السريري للمريض مع الطبيب الطالب. وإذا لم يكن النقل مُبرَّراً، يمكن لكلٍّ من الطبيب الطالب والجرّاح المستشار استخدام رموز الاستشارة بين المهنيين. وتطبيقٌ آخر لهذه الرموز قد يكون المراجعة الافتراضية لجرحٍ ما لتحديد ما إذا كانت العناية الموضعية بالجرح كافية أو أن النقل للتنضير الجراحي ضروري. ويعتمد الرمز المحدّد الأنسب للحالة على الوقت المُنفَق في مراجعة المعلومات وعلى وسيلة ووقت إبلاغ التوصيات إلى الطبيب الطالب.<sup>44</sup>`
            }
          },
          {
            type: 'table',
            caption: { en: 'Interprofessional Consultation Codes', ar: 'رموز الاستشارة بين المهنيين' },
            headers: [
              { en: 'Code', ar: 'الرمز' },
              { en: 'Description', ar: 'الوصف' }
            ],
            rows: [
              [
                { en: '99446', ar: '99446' },
                { en: 'Interprofessional telephone/Internet/electronic health assessment and management service provided by a consultative physician or other qualified healthcare professional, including a verbal and written report to the patient\'s treating/requesting physician or other qualified healthcare professional; 5–10 minutes of medical consultative discussion and review', ar: 'خدمة تقييم وتدبير صحي بين المهنيين عبر الهاتف/الإنترنت/الوسائل الإلكترونية يقدّمها طبيبٌ استشاري أو مهنيٌّ صحي مؤهَّل آخر، تشمل تقريراً شفهياً وكتابياً للطبيب المُعالِج/الطالب أو لمهنيٍّ صحي مؤهَّل آخر؛ 5–10 دقائق من المناقشة والمراجعة الاستشارية الطبية' }
              ],
              [{ en: '99447', ar: '99447' }, { en: '11–20 minutes of medical consultative discussion and review', ar: '11–20 دقيقة من المناقشة والمراجعة الاستشارية الطبية' }],
              [{ en: '99448', ar: '99448' }, { en: '21–30 minutes of medical consultative discussion and review', ar: '21–30 دقيقة من المناقشة والمراجعة الاستشارية الطبية' }],
              [{ en: '99449', ar: '99449' }, { en: '31 minutes or more of medical consultative discussion and review', ar: '31 دقيقة أو أكثر من المناقشة والمراجعة الاستشارية الطبية' }],
              [
                { en: '99451', ar: '99451' },
                { en: 'Interprofessional telephone/Internet/electronic health assessment and management service provided by a consultative physician or other qualified healthcare professional, including a written report to the patient\'s treating/requesting physician or other qualified healthcare professional, 5 minutes of medical consultative discussion and review', ar: 'خدمة تقييم وتدبير صحي بين المهنيين عبر الهاتف/الإنترنت/الوسائل الإلكترونية يقدّمها طبيبٌ استشاري أو مهنيٌّ صحي مؤهَّل آخر، تشمل تقريراً كتابياً للطبيب المُعالِج/الطالب أو لمهنيٍّ صحي مؤهَّل آخر، 5 دقائق من المناقشة والمراجعة الاستشارية الطبية' }
              ],
              [
                { en: '99452', ar: '99452' },
                { en: 'Interprofessional telephone/Internet/electronic health record referral service(s) provided by a treating/requesting physician or other qualified healthcare professional, 30 minutes', ar: 'خدمة (خدمات) إحالة صحية بين المهنيين عبر الهاتف/الإنترنت/السجل الصحي الإلكتروني يقدّمها الطبيب المُعالِج/الطالب أو مهنيٌّ صحي مؤهَّل آخر، 30 دقيقة' }
              ]
            ]
          },
          {
            type: 'subheading', text: { en: 'Health Equity', ar: 'الإنصاف الصحي' }
          },
          {
            type: 'paragraph', hy: '★ الإنصاف: 21 مليون أمريكي بلا إنترنت موثوق + التطبيقات بالإنكليزية فقط',
            html: {
              en: `Although telemedicine in surgery has the potential to improve issues of health equity, particularly in terms of access to specialty care, the implementation of such technologies must be carefully structured to avoid exacerbating disparities. Early data suggest that implementation of telemedicine without addressing technologic or language barriers may further disadvantage certain populations. Twenty-one million Americans lack access to reliable broadband Internet access at home. While state and local governments address this infrastructure issue, telehealth providers and vendors can seek to develop low-bandwidth solutions. Medicare has had consistent coverage of telehealth services; however, state-based Medicaid providers and commercial payers have had varying and inconsistent coverage of these services. Lastly, current patient engagement applications are typically designed only in English, leading to underutilization among non–English speakers.<sup>45–48</sup>`,
              ar: `مع أن التطبيب عن بُعد في الجراحة يحمل إمكانية تحسين قضايا الإنصاف الصحي، لا سيما من حيث الوصول إلى الرعاية الاختصاصية، فإن تطبيق هذه التقنيات يجب أن يُنظَّم بعناية لتجنّب تفاقم الفوارق. وتشير البيانات المبكّرة إلى أن تطبيق التطبيب عن بُعد دون معالجة الحواجز التقنية أو اللغوية قد يزيد من حرمان فئاتٍ سكانية معيّنة. فواحدٌ وعشرون مليون أمريكي يفتقرون إلى الوصول إلى إنترنت عريض النطاق موثوق في منازلهم. وبينما تعالج الحكومات الولائية والمحلية مشكلة البنية التحتية هذه، يمكن لمقدّمي التطبيب عن بُعد وبائعيه السعي إلى تطوير حلولٍ منخفضة عرض النطاق. وقد حافظت Medicare على تغطيةٍ ثابتة لخدمات التطبيب عن بُعد؛ غير أن مقدّمي Medicaid على مستوى الولايات والدافعين التجاريين كانت لديهم تغطيةٌ متفاوتة وغير متّسقة لهذه الخدمات. وأخيراً، فإن تطبيقات إشراك المريض الحالية مُصمَّمة عادةً بالإنكليزية فقط، مما يؤدّي إلى نقص استخدامها بين غير الناطقين بالإنكليزية.<sup>45–48</sup>`
            }
          },
          {
            type: 'subheading', text: { en: 'Lacking and Future Codes', ar: 'الرموز الناقصة والمستقبلية' }
          },
          {
            type: 'paragraph',
            html: {
              en: `There are currently no CMS codes that could be applicable to planned or on-demand telementoring or teleproctoring. Surgeons who are adopting new technologies or new techniques while in practice would likely benefit from telementoring and teleproctoring. Current proctoring models typically require either the expert surgeon or the learning surgeon to travel to a different hospital. When encountering unusual pathology or unusual anatomy, digitized operating rooms now have the capability of allowing a senior or expert surgeon to call into the operating room and view in real time what the operating surgeon is seeing. However, there are no current reimbursement frameworks for these intraoperative consultations. As these technologies permeate operating rooms and enable more complex procedures to be performed closer to where patients live, reimbursement frameworks will need to evolve.`,
              ar: `لا توجد حالياً رموز من CMS يمكن أن تنطبق على الإرشاد عن بُعد أو المراقبة عن بُعد، سواء المُخطَّط لهما أو عند الطلب. والجرّاحون الذين يتبنّون تقنياتٍ جديدة أو أساليبَ جديدة أثناء ممارستهم يُرجَّح أن يستفيدوا من الإرشاد عن بُعد والمراقبة عن بُعد. ونماذج المراقبة الحالية تتطلّب عادةً إما سفر الجرّاح الخبير أو الجرّاح المتعلّم إلى مستشفى آخر. وعند مصادفة أمراضٍ غير معتادة أو تشريحٍ غير معتاد، أصبحت غرف العمليات المُرقمَنة قادرةً الآن على إتاحة اتصال جرّاحٍ كبير أو خبير بغرفة العمليات ومشاهدة ما يراه الجرّاح المُجري للعملية في الوقت الحقيقي. ومع ذلك، لا توجد حالياً أُطُرٌ للسداد لهذه الاستشارات أثناء الجراحة. ومع تغلغل هذه التقنيات في غرف العمليات وتمكينها من إجراء عملياتٍ أكثر تعقيداً أقرب إلى أماكن عيش المرضى، سيلزم تطوّر أُطُر السداد.`
            }
          }
        ]
      },

      /* ===================== 6) FUTURE OF TELEHEALTH ===================== */
      {
        id: 'future',
        title: { en: 'Future of Telehealth in Surgery', ar: 'مستقبل التطبيب عن بُعد في الجراحة' },
        intro: { en: 'An explosion of technologies, the need for robust studies, and the promise of expanded access if implemented equitably.', ar: 'انفجارٌ في التقنيات، والحاجة إلى دراساتٍ متينة، ووعدٌ بتوسيع الوصول إذا طُبِّق بإنصاف.' },
        blocks: [
          {
            type: 'paragraph', hy: '★ مستقبل التطبيب عن بُعد في الجراحة مشرق إذا طُبِّق بشكلٍ صحيح',
            html: {
              en: `There has been an explosion of technologies, tools, and new companies in the telehealth space, many of which target the surgical realm. As these technologies are piloted, integrated, and tested, robust studies are needed to prove their value to patients, surgeons, hospital systems, and payers. Further work also needs to be done in order to ensure that these new technologies bridge rather than exacerbate preexisting health equity issues. The future of telehealth in surgery is bright. If implemented correctly, telehealth has the potential to expand access to surgical specialists, improve prehabilitation, provide platforms for earlier detection of complications, enhance surgical decision-making in the operating room, and reduce healthcare costs.`,
              ar: `حدث انفجارٌ في التقنيات والأدوات والشركات الجديدة في مجال التطبيب عن بُعد، وكثيرٌ منها يستهدف المجال الجراحي. ومع تجريب هذه التقنيات ودمجها واختبارها، تلزم دراساتٌ متينة لإثبات قيمتها للمرضى والجرّاحين وأنظمة المستشفيات والدافعين. كما يلزم بذل مزيدٍ من العمل لضمان أن تجسر هذه التقنيات الجديدة قضايا الإنصاف الصحي القائمة بدلاً من أن تفاقمها. ومستقبل التطبيب عن بُعد في الجراحة مشرق. فإذا طُبِّق بشكلٍ صحيح، يحمل التطبيب عن بُعد إمكانية توسيع الوصول إلى الاختصاصيين الجراحيين، وتحسين التأهيل المسبق، وتوفير منصّاتٍ لكشفٍ أبكر للمضاعفات، وتعزيز اتخاذ القرار الجراحي في غرفة العمليات، وتقليل تكاليف الرعاية الصحية.`
            }
          }
        ]
      }
    ],

    quizMeta: {
      title: 'بنك الأسئلة — التطبيب عن بُعد في الجراحة',
      intro: 'أسئلة مستخرجة من فقرات الفصل المهمة (التعريف، الأطوار الخمسة، الجراحة الروبوتية عن بُعد، العناية المشدّدة الافتراضية، رموز السداد، الإنصاف الصحي). بدّل اللغة من الأعلى.'
    },

    quiz: [
      {
        type: 'اختيار من متعدد', category: 'التعريف',
        q: B('Per the US Department of Health and Human Services, which of the following is NOT included in the definition of telehealth?',
             'بحسب وزارة الصحة والخدمات الإنسانية الأمريكية، أيٌّ مما يلي ليس مشمولاً في تعريف التطبيب عن بُعد؟'),
        options: [
          B('Live conversation by phone or video chat', 'المحادثة الحيّة عبر الهاتف أو الدردشة المرئية'),
          B('Sent and received messages', 'الرسائل المُرسَلة والمُستقبَلة'),
          B('Remote monitoring', 'المراقبة عن بُعد'),
          B('A scheduled in-office physical examination', 'فحصٌ سريري مُجدوَل في العيادة')
        ],
        correct: 3,
        exp: B('Telehealth is the ability to care for a patient WITHOUT an in-office visit; it includes live phone/video, messaging, and remote monitoring. An in-office physical examination is by definition not telehealth.',
               'التطبيب عن بُعد هو القدرة على رعاية المريض دون زيارةٍ في العيادة؛ ويشمل الهاتف/الفيديو الحيّ والرسائل والمراقبة عن بُعد. أما الفحص السريري في العيادة فهو بحكم التعريف ليس تطبيباً عن بُعد.')
      },
      {
        type: 'اختيار من متعدد', category: 'الأطوار',
        q: B('Telehealth use in this chapter is examined across how many phases of surgical care as outlined by the American College of Surgeons?',
             'يُدرَس استخدام التطبيب عن بُعد في هذا الفصل عبر كم طوراً من الرعاية الجراحية كما حدّدتها الكلية الأمريكية للجرّاحين؟'),
        options: [
          B('Three', 'ثلاثة'),
          B('Four', 'أربعة'),
          B('Five', 'خمسة'),
          B('Six', 'ستة')
        ],
        correct: 2,
        exp: B('The ACS outlines five phases: preoperative, immediate preoperative, intraoperative, postoperative, and postdischarge.',
               'تحدّد ACS خمسة أطوار: قبل الجراحي، والمباشر قبل الجراحي، وأثناء الجراحة، وبعد الجراحة، وبعد الخروج.')
      },
      {
        type: 'صح/خطأ', category: 'قبل الجراحة',
        q: B('In the published literature, telehealth for preoperative surgical assessment has been associated with significant delays to surgery and increased complications.',
             'في الأدبيات المنشورة، ارتبط التطبيب عن بُعد للتقييم الجراحي قبل العملية بتأخيراتٍ كبيرة للجراحة وزيادةٍ في المضاعفات.'),
        options: [B('True', 'صح'), B('False', 'خطأ')],
        correct: 1,
        exp: B('False. It has NOT been associated with delays (sometimes shorter time to surgery) or increased complications. It suits medication review and evaluation of objective EMR data well.',
               'خطأ. لم يرتبط بتأخيرات (بل أحياناً بزمنٍ أقصر حتى الجراحة) ولا بزيادة المضاعفات. وهو مناسبٌ جيداً لمراجعة الأدوية وتقييم البيانات الموضوعية في السجل الطبي الإلكتروني.')
      },
      {
        type: 'اختيار من متعدد', category: 'الحالات العاجلة',
        q: B('The primary end goals of "teletrauma" have been described as which of the following?',
             'وُصِفت الأهداف الرئيسية النهائية لـ«الرضوح عن بُعد» (teletrauma) بأنها أيٌّ مما يلي؟'),
        options: [
          B('Replacing the trauma surgeon entirely', 'الاستعاضة عن جرّاح الرضوح بالكامل'),
          B('Reducing potentially avoidable interfacility transfers and eliminating potentially preventable pretransfer deaths', 'تقليل عمليات النقل بين المنشآت التي يمكن تجنّبها وإلغاء الوفيات قبل النقل التي يمكن الوقاية منها'),
          B('Increasing the number of CT scans ordered', 'زيادة عدد فحوص التصوير الطبقي المحوري المطلوبة'),
          B('Eliminating the need for outpatient follow-up', 'إلغاء الحاجة إلى المتابعة الخارجية')
        ],
        correct: 1,
        exp: B('Teletrauma aims to reduce potentially avoidable interfacility transfers and eliminate potentially preventable pretransfer deaths. Virtual triage in free-standing EDs and interhospital transfer has been described as safe and efficient.',
               'يهدف الرضوح عن بُعد إلى تقليل عمليات النقل بين المنشآت التي يمكن تجنّبها وإلغاء الوفيات قبل النقل التي يمكن الوقاية منها. ووُصِف الفرز الافتراضي في أقسام الطوارئ المستقلة والنقل بين المستشفيات بأنه آمنٌ وفعّال.')
      },
      {
        type: 'اختيار من متعدد', category: 'أثناء الجراحة',
        q: B('Regarding telerobotics (remote robotic surgery), which statement is TRUE?',
             'فيما يخصّ الجراحة الروبوتية عن بُعد، أيُّ عبارةٍ صحيحة؟'),
        options: [
          B('It eliminates the need for any surgeon at the patient\'s bedside', 'تُلغي الحاجة إلى أي جرّاحٍ بجانب سرير المريض'),
          B('It was first reported in human patients in 2002', 'سُجِّلت لأول مرة لدى المرضى من البشر عام 2002'),
          B('A bedside surgeon is still required for port placement, robot positioning, and emergencies; latency is a barrier', 'لا يزال يلزم جرّاحٌ بجانب السرير لوضع المنافذ وتموضع الروبوت والطوارئ؛ والتأخّر الزمني عائق'),
          B('It has achieved widespread clinical uptake', 'حقّقت انتشاراً سريرياً واسعاً')
        ],
        correct: 2,
        exp: B('A bedside surgeon is still required for port placement, robot positioning, and unanticipated events/emergencies. Telerobotics was first reported in animals in 2002, is feasible but lacks widespread uptake, and latency/lost connections are barriers.',
               'لا يزال يلزم جرّاحٌ بجانب السرير لوضع المنافذ وتموضع الروبوت والأحداث/الطوارئ غير المتوقّعة. وسُجِّلت الجراحة الروبوتية عن بُعد أولاً في الحيوانات عام 2002، وهي ممكنة لكنها تفتقر للانتشار الواسع، والتأخّر الزمني وفقدان الاتصال عائقان.')
      },
      {
        type: 'اختيار من متعدد', category: 'العناية المشدّدة الافتراضية',
        q: B('In the scoping review of virtual critical care, which use case had demonstrated benefit AND represented the largest percentage of studies (52%)?',
             'في المراجعة الاستطلاعية للعناية المشدّدة الافتراضية، أيُّ حالة استخدامٍ كانت لها منفعةٌ مُثبَتة ومثّلت أكبر نسبةٍ من الدراسات (52%)؟'),
        options: [
          B('Facilitating transfer', 'تيسير النقل'),
          B('Improving compliance', 'تحسين الالتزام'),
          B('Extending coverage', 'توسيع التغطية'),
          B('Reducing length of stay', 'تقليل مدة الإقامة')
        ],
        correct: 2,
        exp: B('Extending coverage (52% of studies) had demonstrated benefit, as did improving compliance (40%). Facilitating transfer (8%) did not show demonstrated benefit. The vICU showed benefit for coverage/compliance but not for reducing transfers.',
               'توسيع التغطية (52% من الدراسات) كانت له منفعةٌ مُثبَتة، وكذلك تحسين الالتزام (40%). أما تيسير النقل (8%) فلم يُظهِر منفعةً مُثبَتة. وأظهرت العناية المشدّدة الافتراضية منفعةً للتغطية/الالتزام لكن ليس لتقليل عمليات النقل.')
      },
      {
        type: 'اختيار من متعدد', category: 'بعد الجراحة',
        q: B('Which of the following models provides an inpatient level of care outside the hospital walls and was developed at the Mayo Clinic in Florida?',
             'أيٌّ من النماذج التالية يقدّم مستوى رعاية المرضى الداخليين خارج جدران المستشفى وطُوِّر في Mayo Clinic في فلوريدا؟'),
        options: [
          B('Hospital at Home', 'المستشفى في المنزل'),
          B('The hybrid Care Hotel', 'فندق الرعاية الهجين'),
          B('Virtual sitters', 'المراقبون الافتراضيون'),
          B('Virtual ICU (VICU)', 'العناية المشدّدة الافتراضية')
        ],
        correct: 1,
        exp: B('The hybrid Care Hotel was developed at the Mayo Clinic in Florida, combining daytime in-person RN monitoring with 24-hour virtual RN telemonitoring in a hotel setting for low-risk postoperative patients.',
               'طُوِّر فندق الرعاية الهجين في Mayo Clinic في فلوريدا، جامعاً بين مراقبةٍ حضورية نهارية من ممرضةٍ مُسجَّلة ومراقبةٍ افتراضية على مدار 24 ساعة من ممرضةٍ مُسجَّلة في بيئة فندقية للمرضى منخفضي الخطورة بعد الجراحة.')
      },
      {
        type: 'صح/خطأ', category: 'بعد الخروج',
        q: B('Numerous observational studies and a randomized controlled trial have shown equivalent safety of substituting telehealth visits for in-person visits for routine postdischarge visits, particularly in lower-risk elective procedures.',
             'أظهرت دراساتٌ رصدية عديدة وتجربةٌ معشّاة مضبوطة أماناً مكافئاً لاستبدال الزيارات الحضورية بزيارات التطبيب عن بُعد في الزيارات الروتينية بعد الخروج، لا سيما في الإجراءات الانتخابية منخفضة الخطورة.'),
        options: [B('True', 'صح'), B('False', 'خطأ')],
        correct: 0,
        exp: B('True. The postdischarge phase is the most studied. Virtual visits showed equivalent safety, less time off work/travel, high satisfaction, and no increase in ED visits, observation, or admissions.',
               'صح. الطور بعد الخروج هو الأكثر دراسةً. أظهرت الزيارات الافتراضية أماناً مكافئاً، وتقليلاً لوقت الغياب عن العمل والسفر، ورضاً عالياً، ودون زيادةٍ في زيارات الطوارئ أو الملاحظة أو القبول.')
      },
      {
        type: 'اختيار من متعدد', category: 'السداد المالي',
        q: B('Remote therapeutic monitoring (RTM) codes differ from remote physiologic monitoring (RPM) codes in which key way?',
             'تختلف رموز المراقبة العلاجية عن بُعد (RTM) عن رموز المراقبة الفيزيولوجية عن بُعد (RPM) بأيّ طريقةٍ جوهرية؟'),
        options: [
          B('RTM always requires a physiologic monitoring device', 'تتطلّب المراقبة العلاجية عن بُعد دائماً جهاز مراقبةٍ فيزيولوجي'),
          B('In RTM a physiologic device can be used but is NOT required (patient may self-report data)', 'في المراقبة العلاجية عن بُعد يمكن استخدام جهازٍ فيزيولوجي لكنه غير مطلوب (قد يُبلِّغ المريض ذاتياً عن البيانات)'),
          B('RTM is only billable by surgeons', 'لا يمكن فوترة المراقبة العلاجية عن بُعد إلا من قِبل الجرّاحين'),
          B('RTM cannot be used for prehabilitation', 'لا يمكن استخدام المراقبة العلاجية عن بُعد للتأهيل المسبق')
        ],
        correct: 1,
        exp: B('In RTM a physiologic monitoring device can be used but is NOT required; patients may enter self-reported data (e.g., medication adherence, pain, smoking cessation progress). RTM was approved for respiratory and musculoskeletal conditions.',
               'في المراقبة العلاجية عن بُعد يمكن استخدام جهاز مراقبةٍ فيزيولوجي لكنه غير مطلوب؛ وقد يُدخِل المرضى بياناتٍ مُبلَّغة ذاتياً (مثل الالتزام الدوائي، والألم، وتقدّم الإقلاع عن التدخين). وأُقِرّت المراقبة العلاجية عن بُعد للحالات التنفّسية والعضلية الهيكلية.')
      },
      {
        type: 'اختيار من متعدد', category: 'الإنصاف الصحي',
        q: B('Which is a recognized barrier to equitable telehealth implementation mentioned in the chapter?',
             'أيٌّ مما يلي حاجزٌ معترَفٌ به أمام تطبيق التطبيب عن بُعد بإنصاف، ذُكِر في الفصل؟'),
        options: [
          B('Universal high-speed broadband in all American homes', 'إنترنت عريض النطاق فائق السرعة في جميع المنازل الأمريكية'),
          B('21 million Americans lacking reliable home broadband, and apps typically designed only in English', '21 مليون أمريكي يفتقرون لإنترنت منزلي موثوق، وتطبيقاتٌ مُصمَّمة عادةً بالإنكليزية فقط'),
          B('Consistent commercial payer coverage in every state', 'تغطيةٌ متّسقة من الدافعين التجاريين في كل ولاية'),
          B('Mandatory multilingual design of all patient apps', 'تصميمٌ متعدّد اللغات إلزامي لجميع تطبيقات المرضى')
        ],
        correct: 1,
        exp: B('Twenty-one million Americans lack reliable home broadband, and patient engagement apps are typically English-only, causing underutilization among non-English speakers. Implementation without addressing technology/language barriers can worsen disparities.',
               'واحدٌ وعشرون مليون أمريكي يفتقرون لإنترنت منزلي موثوق، وتطبيقات إشراك المريض عادةً بالإنكليزية فقط، مما يسبّب نقص استخدامها بين غير الناطقين بالإنكليزية. والتطبيق دون معالجة حواجز التقنية/اللغة قد يفاقم الفوارق.')
      },
      {
        type: 'صح/خطأ', category: 'الرموز المستقبلية',
        q: B('There are currently no CMS reimbursement codes applicable to planned or on-demand telementoring or teleproctoring.',
             'لا توجد حالياً رموز سدادٍ من CMS تنطبق على الإرشاد عن بُعد أو المراقبة عن بُعد، سواء المُخطَّط لهما أو عند الطلب.'),
        options: [B('True', 'صح'), B('False', 'خطأ')],
        correct: 0,
        exp: B('True. No current CMS codes cover telementoring/teleproctoring, and there are no reimbursement frameworks for intraoperative teleconsultations—an area where frameworks will need to evolve.',
               'صح. لا توجد رموز حالية من CMS تغطّي الإرشاد/المراقبة عن بُعد، ولا توجد أُطُر سدادٍ للاستشارات أثناء الجراحة عن بُعد — وهو مجالٌ ستحتاج فيه الأُطُر إلى التطوّر.')
      }
    ]
  };
})();
