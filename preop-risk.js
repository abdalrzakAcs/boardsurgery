/* ============================================================
   فصل 4 — تقييم المخاطر قبل الجراحة والتغيّرات في عصر كوفيد-19
   Preoperative Risk Assessment and Alterations in the COVID-19 Era
   المصدر: Sabiston Textbook of Surgery, 22nd ed., Chapter 4
   تفريغ حرفي + ترجمة عربية كاملة (بلا حذف) — الاستشهادات مُبقاة كـ <sup>
   ============================================================ */
(function () {
  function B(en, ar) {
    return '<span class="i18n-en">' + en + '</span><span class="i18n-ar">' + ar + '</span>';
  }

  window.LECTURE_DATA = {
    meta: {
      pageTitle: 'تقييم المخاطر قبل الجراحة — البورد الجراحي',
      title: 'تقييم المخاطر قبل الجراحة (وعصر كوفيد-19)',
      brand: 'M Y · E X A M S',
      subtitle: 'Preoperative Risk Assessment · Sabiston فصل 4',
      metaItems: [
        { icon: '📖', text: 'فصل 4' },
        { icon: '📈', text: 'تقييم المخاطر' },
        { icon: '🌐', text: 'إنكليزي ↔ عربي' },
        { icon: '📊', text: '7 جداول + 4 أشكال' }
      ],
      footer: {
        brand: 'M Y · E X A M S',
        line1: 'منصة تحضير البورد الجراحي',
        line2: 'المصدر: Sabiston Textbook of Surgery, 22nd ed., Ch. 4 — مادة مُعاد صياغتها ثنائية اللغة للأغراض التعليمية'
      }
    },

    tabs: [
      { id: 'intro', icon: '🎯', label: { en: 'Introduction', ar: 'مقدمة' } },
      { id: 'riskfactors', icon: '⚠️', label: { en: 'Risk Factors', ar: 'عوامل الخطر' } },
      { id: 'evaluation', icon: '🩺', label: { en: 'Risk Evaluation', ar: 'تقييم الخطر' } },
      { id: 'global-tools', icon: '🌐', label: { en: 'Global Risk Tools', ar: 'أدوات الخطر العامة' } },
      { id: 'cardiac-tools', icon: '🫀', label: { en: 'Cardiac Risk Tools', ar: 'أدوات الخطر القلبية' } },
      { id: 'respiratory-tools', icon: '🫁', label: { en: 'Respiratory Risk Tools', ar: 'أدوات الخطر التنفسية' } },
      { id: 'frailty-tools', icon: '🧓', label: { en: 'Functional & Frailty Tools', ar: 'أدوات الوظيفة والهشاشة' } },
      { id: 'horizons', icon: '🤖', label: { en: 'AI & New Horizons', ar: 'الذكاء الاصطناعي وآفاق جديدة' } },
      { id: 'quiz', icon: '📝', label: { en: 'Question Bank', ar: 'بنك الأسئلة' } }
    ],

    keypoints: {
      center: { en: 'Preoperative Risk Assessment', ar: 'تقييم المخاطر قبل الجراحة' },
      branches: [
        {
          icon: '⚠️', title: { en: 'Key Risk Factors', ar: 'أهم عوامل الخطر' },
          items: [
            { en: '~10% of patients are high-risk; surgeons are unreliable at identifying them', ar: '~10% من المرضى عالو الخطر؛ والجرّاحون غير موثوقين في تحديدهم' },
            { en: 'Frailty, anemia (Hgb <13 M / <12 F), malnutrition (albumin <3.5 g/dL), smoking, alcohol (>4 drinks/day)', ar: 'الهشاشة، فقر الدم (خضاب <13 ذكور/<12 إناث)، سوء التغذية (ألبومين <3.5)، التدخين، الكحول (>4 مشروبات/يوم)' }
          ]
        },
        {
          icon: '🏃', title: { en: 'Functional Capacity', ar: 'السعة الوظيفية' },
          items: [
            { en: '1 MET ≈ 3.5 mL O₂/kg/min; <4 METs = poor functional status, ↑ risk', ar: '1 MET ≈ 3.5 مل O₂/كغ/د؛ <4 METs = حالة وظيفية ضعيفة، خطر مرتفع' },
            { en: 'Tools: DASI, CPET (VO₂)', ar: 'الأدوات: DASI، CPET (استهلاك الأكسجين VO₂)' }
          ]
        },
        {
          icon: '🌐', title: { en: 'Global Tools', ar: 'الأدوات العامة' },
          items: [
            { en: 'ASA I–VI (subjective); Charlson Index (objective)', ar: 'ASA من I إلى VI (ذاتي)؛ مشعر Charlson (موضوعي)' },
            { en: 'ACS NSQIP calculator (21 vars); SURPAS (9 vars → 16 outcomes); 9-point S-MPM', ar: 'حاسبة ACS NSQIP (21 متغيّراً)؛ SURPAS (9 متغيّرات ← 16 مخرَجاً)؛ S-MPM ذو 9 نقاط' }
          ]
        },
        {
          icon: '🫀', title: { en: 'Organ-Specific Tools', ar: 'أدوات نوعية للأعضاء' },
          items: [
            { en: 'Cardiac: RCRI (6 factors), Gupta MICA, AUB-HAS2', ar: 'قلبية: RCRI (6 عوامل)، Gupta MICA، AUB-HAS2' },
            { en: 'Respiratory: ARISCAT, Arozullah, STOP-BANG (OSA), Gupta', ar: 'تنفسية: ARISCAT، Arozullah، STOP-BANG (انقطاع النفس)، Gupta' }
          ]
        },
        {
          icon: '🤖', title: { en: 'Frailty & AI', ar: 'الهشاشة والذكاء الاصطناعي' },
          items: [
            { en: 'Frailty: RAI, Fried phenotype (5 criteria)', ar: 'الهشاشة: RAI، النمط الظاهري لـ Fried (5 معايير)' },
            { en: 'Machine learning: Pythia, MySurgeryRisk (EHR-based)', ar: 'تعلّم الآلة: Pythia، MySurgeryRisk (من السجل الصحي الإلكتروني)' }
          ]
        }
      ]
    },

    sections: [
      /* ===================== INTRODUCTION ===================== */
      {
        id: 'intro',
        title: { en: 'Introduction', ar: 'مقدمة' },
        intro: { en: 'Why preoperative risk assessment matters for decision-making and optimization.', ar: 'لماذا يهمّ تقييم المخاطر قبل الجراحة لاتخاذ القرار والتحسين.' },
        blocks: [
          {
            type: 'paragraph', hy: '★ أهمية تقييم الخطر — عالي العائد',
            html: {
              en: `Preoperative assessment of surgical risk is a critical skill for surgeons to guide surgical decision-making, inform patient decision-making, and guide perioperative optimization. Most patients are at low risk of surgical complications, with a small portion, about 10%, being at high risk of complications.<sup>1</sup> Surgeons are not reliably good at identifying patients at high risk of complications after surgery.<sup>2</sup> The consequences of failing to identify high-risk patients are significant, leading to elevated in-hospital morbidity and mortality rates.`,
              ar: `يُعدّ تقييم المخاطر الجراحية قبل العملية مهارةً حاسمة للجرّاحين لتوجيه القرار الجراحي، وإرشاد قرار المريض، وتوجيه التحسين حول الجراحة. ومعظم المرضى منخفضو الخطر للمضاعفات الجراحية، مع نسبةٍ صغيرة — نحو 10% — عالية الخطر للمضاعفات.<sup>1</sup> والجرّاحون ليسوا جيّدين بشكلٍ موثوق في تحديد المرضى عالي الخطر للمضاعفات بعد الجراحة.<sup>2</sup> وعواقب الإخفاق في تحديد المرضى عالي الخطر كبيرة، إذ تؤدّي إلى ارتفاع معدّلات المراضة والوفيات داخل المستشفى.`
            }
          },
          {
            type: 'paragraph',
            html: {
              en: `Accumulated experience in the fields of surgery and perioperative care coupled with advancements in science and technology have led to the refinement of surgical indications, the standardization of modern surgical techniques, and the establishment of comprehensive perioperative care protocols. Despite this, all surgery continues to carry a risk of morbidity and mortality. Although patient selection for surgical treatment is still often influenced by a surgeon's personal experience and judgment, the estimation of individual risk-to-benefit ratios for specific surgical procedures and patients can provide a more objective basis for decision-making. Here, we discuss the importance of preoperative risk assessment, examine common risk factors in the surgical population, explore current models for predicting risk and adverse events, and consider how the COVID-19 global pandemic changed the landscape of surgical risk assessment.`,
              ar: `أدّت الخبرة المتراكمة في مجالَي الجراحة والرعاية حول الجراحة، مقترنةً بالتطوّرات العلمية والتقنية، إلى تنقيح استطبابات الجراحة، وتوحيد التقنيات الجراحية الحديثة، وإرساء بروتوكولاتٍ شاملة للرعاية حول الجراحة. ورغم ذلك، تظلّ كل جراحةٍ تحمل خطر مراضةٍ ووفيات. ومع أن انتقاء المرضى للعلاج الجراحي لا يزال غالباً متأثّراً بخبرة الجرّاح الشخصية وحكمه، فإن تقدير نسب الخطر إلى الفائدة الفردية لإجراءاتٍ ومرضى محددين يمكن أن يوفّر أساساً أكثر موضوعية لاتخاذ القرار. وهنا نناقش أهمية تقييم المخاطر قبل الجراحة، ونفحص عوامل الخطر الشائعة في المجتمع الجراحي، ونستكشف النماذج الحالية للتنبّؤ بالخطر والأحداث الضائرة، وننظر في كيف غيّرت جائحة كوفيد-19 العالمية مشهد تقييم المخاطر الجراحية.`
            }
          }
        ]
      },
      /* ===================== RISK FACTORS ===================== */
      {
        id: 'riskfactors',
        title: { en: 'Risk Factors', ar: 'عوامل الخطر' },
        intro: { en: 'Patient-related, medication-related, anesthesia-related, and procedure-related factors.', ar: 'عوامل متعلّقة بالمريض، وبالأدوية، وبالتخدير، وبالإجراء.' },
        blocks: [
          {
            type: 'paragraph',
            html: {
              en: `Here, we review common risk factors that contribute to patient risk. These are divided into patient-related, anesthesia-related, and procedure-related risk factors.`,
              ar: `نستعرض هنا عوامل الخطر الشائعة التي تسهم في خطر المريض. وتُقسَم إلى عوامل خطرٍ متعلّقة بالمريض، ومتعلّقة بالتخدير، ومتعلّقة بالإجراء.`
            }
          },
          { type: 'subheading', text: { en: 'Patient-Related — Age', ar: 'متعلّقة بالمريض — العمر' } },
          {
            type: 'paragraph',
            html: {
              en: `Patient age is a commonly employed metric when evaluating patient risk for surgery; however, studies have been mixed on the direct association. Although some studies have demonstrated an association between increasing chronologic age and the risk of mortality after elective surgery,<sup>3</sup> others have demonstrated no difference in mortality at extremes of age when compared with matched patients not undergoing surgery.<sup>4</sup> Overall, agreement exists that after adjusting for comorbidities more common with age, the independent impact of age on postoperative outcomes is modest. Although older patients may benefit from increased awareness, age should not be used as the sole criterion to guide preoperative evaluation or testing or to withhold a surgical procedure.<sup>5</sup>`,
              ar: `عمر المريض مقياسٌ شائع الاستخدام عند تقييم خطر المريض للجراحة؛ غير أن الدراسات متباينة بشأن الارتباط المباشر. فمع أن بعض الدراسات أظهرت ارتباطاً بين ازدياد العمر الزمني وخطر الوفاة بعد الجراحة الانتخابية،<sup>3</sup> أظهرت أخرى عدم وجود فرقٍ في الوفيات عند أطراف العمر مقارنةً بمرضى مطابَقين لا يخضعون لجراحة.<sup>4</sup> وعموماً، يوجد اتفاقٌ على أنه بعد التصحيح للأمراض المرافقة الأكثر شيوعاً مع التقدّم في العمر، يكون الأثر المستقل للعمر في المخرَجات بعد الجراحة متواضعاً. ومع أن المرضى الأكبر سناً قد يستفيدون من زيادة الانتباه، لا ينبغي استخدام العمر معياراً وحيداً لتوجيه التقييم أو الفحص قبل الجراحة أو لمنع إجراءٍ جراحي.<sup>5</sup>`
            }
          },
          { type: 'subheading', text: { en: 'Comorbid Conditions', ar: 'الأمراض المرافقة' } },
          {
            type: 'paragraph',
            html: {
              en: `A patient history of comorbid conditions such as cardiovascular disease (coronary or peripheral artery disease, stroke, heart failure), chronic obstructive pulmonary disease (COPD), chronic renal failure, diabetes mellitus, obesity, hypertension, hyperlipidemia, and cancer has been shown to increase perioperative risk. A thorough history and physical examination during the preoperative assessment, as well as self-administered questionnaires and preoperative comorbidity scoring systems such as the American Society of Anesthesiologists (ASA) Physical Status Classification System (ASA class) and Charlson Comorbidity Index, can assist in objective measure of comorbidity burden and its implication on surgical risk. These will be discussed in the following pages.`,
              ar: `ثبت أن وجود قصةٍ مرضية لأمراضٍ مرافقة كالداء القلبي الوعائي (داء الشرايين الإكليلية أو المحيطية، السكتة، قصور القلب)، والداء الرئوي الانسدادي المزمن (COPD)، والقصور الكلوي المزمن، والداء السكري، والبدانة، وارتفاع الضغط، وفرط شحوم الدم، والسرطان، يزيد الخطر حول الجراحة. والقصة والفحص السريري الدقيقان أثناء التقييم قبل الجراحة، إضافةً إلى الاستبيانات الذاتية وأنظمة تسجيل الأمراض المرافقة قبل الجراحة مثل نظام تصنيف الحالة الفيزيائية للجمعية الأمريكية لأطباء التخدير (صنف ASA) ومشعر Charlson للأمراض المرافقة، يمكن أن تساعد في القياس الموضوعي لعبء الأمراض المرافقة وأثره في الخطر الجراحي. وستُناقَش هذه في الصفحات التالية.`
            }
          },
          { type: 'subheading', text: { en: 'Functional Capacity', ar: 'السعة الوظيفية' } },
          {
            type: 'paragraph', hy: '★ السعة الوظيفية (<4 بلوكات / طابقَين) — عالي العائد',
            html: {
              en: `Patient functional capacity has been shown to be a reliable predictor of surgical risk.<sup>6,7</sup> In general, healthy patients with at least moderate functional capacity have a low risk for major perioperative complications. Patients who report poor exercise capacity, defined as the inability to walk more than four blocks or climb more than two flights of stairs, have twice as many major postoperative complications when compared with those with good exercise capacity.<sup>8</sup> Functional capacity can be assessed using scoring systems such as the Duke Activity Status Index (DASI) and the Measurement of Exercise Tolerance before Surgery (METS). These will be discussed further later.`,
              ar: `ثبت أن السعة الوظيفية للمريض مُنبئٌ موثوق بالخطر الجراحي.<sup>6,7</sup> وعموماً، المرضى الأصحّاء ذوو السعة الوظيفية المتوسطة على الأقل لديهم خطرٌ منخفض للمضاعفات الكبرى حول الجراحة. والمرضى الذين يُبلِغون عن سعة تمرينٍ ضعيفة — مُعرَّفة بعدم القدرة على المشي أكثر من أربعة بلوكات (مربّعات سكنية) أو صعود أكثر من طابقَين من الدرج — لديهم ضعف عدد المضاعفات الكبرى بعد الجراحة مقارنةً بذوي سعة التمرين الجيّدة.<sup>8</sup> ويمكن تقييم السعة الوظيفية بأنظمة تسجيلٍ مثل مشعر حالة النشاط في Duke (DASI) وقياس تحمّل التمرين قبل الجراحة (METS). وستُناقَش لاحقاً.`
            }
          },
          { type: 'subheading', text: { en: 'Obesity', ar: 'البدانة' } },
          {
            type: 'paragraph',
            html: {
              en: `The study of the association between obesity and postsurgical mortality has shown conflicting results in noncardiac surgery, and an "obesity paradox" has been found with high event rates with extremes of weight categories (underweight and morbidly obese) and lower mortality in overweight and obese patients as compared with normal BMI.<sup>9-11</sup> However, obesity has been linked to morbidities such as surgical site infections, deep vein thrombosis, and pulmonary embolism.<sup>12,13</sup> Specifically, when compared with normal-weight patients, overweight and obese patients in classes I, II, and III all had higher adjusted odds of developing infection, venous thromboembolism, and renal complications, but they did not exhibit elevated odds of other postoperative complications as defined by the American College of Surgeons National Surgical Quality Improvement Program (ACS NSQIP), including mortality, overall morbidity, urinary tract infection, pulmonary and cardiac issues, bleeding, stroke, unplanned readmission, or nonhome discharge (except for class III patients).<sup>13</sup>`,
              ar: `أظهرت دراسة الارتباط بين البدانة والوفيات بعد الجراحة نتائج متضاربة في الجراحة غير القلبية، ووُجِدت «مفارقة البدانة» (obesity paradox) بمعدّلات أحداثٍ عالية عند أطراف فئات الوزن (نقص الوزن والبدانة المرضية) ووفياتٍ أقل في المرضى زائدي الوزن والبدينين مقارنةً بمشعر كتلة الجسم الطبيعي.<sup>9-11</sup> غير أن البدانة رُبِطت بمراضاتٍ مثل انتانات موضع العمل الجراحي، وخثار الأوردة العميقة، والصمّة الرئوية.<sup>12,13</sup> وتحديداً، مقارنةً بمرضى الوزن الطبيعي، كان للمرضى زائدي الوزن والبدينين في الأصناف I وII وIII جميعاً احتمالاتٌ مُصحَّحة أعلى لتطوّر الانتان، والانصمام الخثاري الوريدي، والمضاعفات الكلوية، لكنهم لم يُبدوا احتمالاتٍ مرتفعة لمضاعفاتٍ أخرى بعد الجراحة كما يعرّفها البرنامج الوطني لتحسين جودة الجراحة (ACS NSQIP)، بما فيها الوفيات، والمراضة الإجمالية، وانتان السبيل البولي، والمشكلات الرئوية والقلبية، والنزف، والسكتة، وإعادة القبول غير المخطّطة، أو الخروج إلى غير المنزل (باستثناء مرضى الصنف III).<sup>13</sup>`
            }
          },
          { type: 'subheading', text: { en: 'Frailty', ar: 'الهشاشة' } },
          {
            type: 'paragraph', hy: '★ الهشاشة — عالي العائد',
            html: {
              en: `Frailty is most often defined as an aging-related syndrome of physiologic decline, characterized by marked vulnerability to adverse health outcomes. However, frailty can be applied to individuals of any age. Frail individuals often present with symptoms including weakness and fatigue, are often medically complex, and have reduced tolerance for medical and surgical interventions. Frailty is of particular importance in surgical patients because frail patients have decreased physiologic reserve and therefore may be unable to appropriately compensate after the surgical stress response. A diagnosis of frailty has been strongly associated with postoperative morbidity and mortality, increased likelihood of nonhome discharge, and increased 30-day readmission. As such, the evaluation of a patient's frailty before surgery is an important component of the risk stratification process. Frailty can be measured broadly by using either (1) the deficit accumulation model that measures deficits across various domains (medical comorbidities, function, cognition, nutrition, social, and psychological) that lead to increased vulnerability for occurrence of adverse events as proposed by Rockwood et al.<sup>14</sup> or (2) the phenotypic model that measures the outward manifestations of frailty such as poor endurance, low activity, slowness, and so on, as proposed by Fried et al.<sup>15</sup>`,
              ar: `تُعرَّف الهشاشة غالباً بأنها متلازمةٌ مرتبطة بالتقدّم في العمر من التدهور الفيزيولوجي، تتّسم بقابليةٍ ملحوظة للتأذّي بالمخرَجات الصحية الضائرة. غير أن الهشاشة يمكن أن تنطبق على أفرادٍ من أي عمر. وكثيراً ما يتظاهر الأفراد الهشّون بأعراضٍ تشمل الضعف والتعب، وغالباً ما يكونون معقّدين طبياً، ولديهم تحمّلٌ منخفض للتدخّلات الطبية والجراحية. والهشاشة ذات أهميةٍ خاصة لدى المرضى الجراحيين لأن المرضى الهشّين لديهم احتياطيٌّ فيزيولوجي منخفض، ومن ثمّ قد يعجزون عن التعويض المناسب بعد استجابة الكرب الجراحي. وقد ارتبط تشخيص الهشاشة ارتباطاً قوياً بالمراضة والوفيات بعد الجراحة، وزيادة احتمال الخروج إلى غير المنزل، وزيادة إعادة القبول خلال 30 يوماً. ولذلك، فإن تقييم هشاشة المريض قبل الجراحة مكوّنٌ مهم من عملية تصنيف الخطر. ويمكن قياس الهشاشة عموماً باستخدام إما: (1) نموذج تراكم العجز الذي يقيس العجوزات عبر مجالاتٍ متنوعة (الأمراض المرافقة، الوظيفة، الإدراك، التغذية، الاجتماعي، النفسي) التي تؤدّي إلى زيادة القابلية لحدوث الأحداث الضائرة كما اقترحه Rockwood وزملاؤه،<sup>14</sup> أو (2) النموذج النمطي الظاهري الذي يقيس المظاهر الخارجية للهشاشة كضعف التحمّل، وقلّة النشاط، والبطء، وما إلى ذلك، كما اقترحه Fried وزملاؤه.<sup>15</sup>`
            }
          },
          { type: 'subheading', text: { en: 'Anemia', ar: 'فقر الدم' } },
          {
            type: 'paragraph',
            html: {
              en: `Anemia, defined as a hemoglobin concentration less than 13 g/dL in males and 12 g/dL in females, is prevalent in patients with critical illness and in those presenting for surgical care. There is a strong association between anemia and perioperative morbidity and mortality. Specifically, patients with anemia have increased risk-adjusted odds of mortality, cardiac injury, respiratory dysfunction, and renal injury. Studies that stratify the degree of anemia demonstrate that the magnitude of the risk tends to progress with the severity of anemia, from mild to moderate and severe.<sup>16</sup>`,
              ar: `فقر الدم، المُعرَّف بتركيز خضابٍ أقل من 13 غ/دل في الذكور و12 غ/دل في الإناث، شائعٌ في المرضى ذوي المرض الحرج وفي المتقدّمين للرعاية الجراحية. وثمّة ارتباطٌ قوي بين فقر الدم والمراضة والوفيات حول الجراحة. وتحديداً، المرضى المصابون بفقر الدم لديهم احتمالاتٌ مُصحَّحة الخطر مرتفعة للوفاة، والأذية القلبية، والخلل التنفّسي، والأذية الكلوية. والدراسات التي تصنّف درجة فقر الدم تُظهِر أن مقدار الخطر يميل إلى التصاعد مع شدّة فقر الدم، من الخفيف إلى المتوسط إلى الشديد.<sup>16</sup>`
            }
          },
          { type: 'subheading', text: { en: 'Nutritional Status', ar: 'الحالة التغذوية' } },
          {
            type: 'paragraph', hy: '★ الألبومين <3.5 = سوء تغذية — عالي العائد',
            html: {
              en: `Malnutrition significantly increases surgical risk. Specifically, malnutrition can delay the healing process after surgery, leading to slower recovery times and an increased risk of infection. Additionally, malnourished individuals may have a compromised immune system and often have electrolyte imbalances, fluid balance issues, and underlying organ dysfunction. One useful marker of preoperative nutritional status is serum albumin level. A serum albumin level >3.5 g/dL suggests adequate protein stores and confers a protective effect through several biologic mechanisms. Serum albumin level <3.5 g/dL in a noncritically ill and well-hydrated patient suggests malnutrition.<sup>17</sup> The patient-reported Malnutrition Screening Tool<sup>18</sup> assesses weight loss and appetite loss to flag high-risk patients. Preoperative assessment and optimization of nutritional status through dietary changes or supplementation in surgical patients are critical.`,
              ar: `يزيد سوء التغذية الخطر الجراحي بشكلٍ كبير. وتحديداً، يمكن لسوء التغذية أن يؤخّر عملية الالتئام بعد الجراحة، فيؤدّي إلى أوقات تعافٍ أبطأ وزيادة خطر الانتان. وإضافةً إلى ذلك، قد يكون لدى الأفراد سيّئي التغذية جهازٌ مناعي مُضعَف، وغالباً ما تكون لديهم اختلالاتٌ في الشوارد، ومشكلاتٌ في توازن السوائل، وخللٌ كامن في وظيفة الأعضاء. وأحد الواسمات المفيدة للحالة التغذوية قبل الجراحة هو مستوى ألبومين المصل. فمستوى ألبومين المصل >3.5 غ/دل يُشير إلى مخزون بروتينٍ كافٍ ويمنح تأثيراً وقائياً عبر عدّة آلياتٍ حيوية. ومستوى ألبومين المصل <3.5 غ/دل في مريضٍ غير حرجٍ وجيّد الإماهة يُشير إلى سوء التغذية.<sup>17</sup> وأداة تحرّي سوء التغذية المُبلَّغ عنها من المريض<sup>18</sup> تقيّم فقدان الوزن وفقدان الشهية للإشارة إلى المرضى عالي الخطر. والتقييم والتحسين قبل الجراحة للحالة التغذوية عبر تغييراتٍ غذائية أو مكمّلاتٍ في المرضى الجراحيين أمرٌ حاسم.`
            }
          },
          { type: 'subheading', text: { en: 'Glycemic Control', ar: 'ضبط سكر الدم' } },
          {
            type: 'paragraph',
            html: {
              en: `Perioperative dysglycemia is associated with poor surgical outcomes, including elevated risk of postoperative infection, prolonged hospital stay, and increased mortality in both cardiac and noncardiac surgical patients. Extremes of blood glucose levels, both high and low, have negative effects. In general, hyperglycemia inhibits wound healing, contributing to increased inflammation, susceptibility to infection, and, ultimately, multiorgan dysfunction.<sup>19</sup> Hypoglycemia, on the other hand, stimulates the release of stress hormones, which may alter cardiovascular physiology and impair cognitive function and may precede neurologic complications such as seizure and loss of consciousness. A balanced approach to glycemic management during the perioperative period, emphasizing the minimization of hypoglycemia and moderate control of hyperglycemia, is critical, and therapy should be tailored to the patient's preexisting glycemic status.<sup>19</sup>`,
              ar: `يرتبط اضطراب سكر الدم حول الجراحة بمخرَجاتٍ جراحية سيّئة، منها ارتفاع خطر الانتان بعد الجراحة، وإطالة الإقامة في المستشفى، وزيادة الوفيات في المرضى الجراحيين القلبيين وغير القلبيين على حدٍّ سواء. ولأطراف مستويات سكر الدم، المرتفعة والمنخفضة معاً، آثارٌ سلبية. وعموماً، يُثبّط فرط سكر الدم التئام الجرح، مسهماً في زيادة الالتهاب، والقابلية للانتان، وفي النهاية خلل وظائف الأعضاء المتعدد.<sup>19</sup> أما نقص سكر الدم، فيُحفّز إطلاق هرمونات الكرب التي قد تُغيّر الفيزيولوجيا القلبية الوعائية وتُضعِف الوظيفة المعرفية، وقد يسبق مضاعفاتٍ عصبية كالاختلاج وفقدان الوعي. ومقاربةٌ متوازنة لتدبير سكر الدم خلال الفترة حول الجراحة، تشدّد على تقليل نقص السكر والضبط المعتدل لفرطه، أمرٌ حاسم، وينبغي تكييف العلاج بحسب الحالة السكرية السابقة للمريض.<sup>19</sup>`
            }
          },
          { type: 'subheading', text: { en: 'Alcohol Use', ar: 'تعاطي الكحول' } },
          {
            type: 'paragraph',
            html: {
              en: `Alcohol use is increasingly acknowledged as a prevalent and modifiable risk factor for surgical complications. Studies have shown that patients who consume more than four drinks daily have a two- to threefold increased risk of postoperative complications compared with those with a daily intake of fewer than two drinks, particularly cardiopulmonary, infectious, and neurologic complications.<sup>20</sup> Although it is clear that preoperative assessment of alcohol use is critical, straightforward questioning regarding the frequency and quantity of alcohol use during history taking lacks sensitivity and fails to identify up to 50% of surgical patients with alcohol misuse.<sup>21</sup> Specific tools to evaluate alcohol use and associated risks are discussed further later.`,
              ar: `يُعترَف بتعاطي الكحول على نحوٍ متزايد كعامل خطرٍ شائع وقابل للتعديل للمضاعفات الجراحية. وأظهرت الدراسات أن المرضى الذين يتناولون أكثر من أربعة مشروباتٍ يومياً لديهم خطرٌ متزايد بمقدار ضعفين إلى ثلاثة أضعاف للمضاعفات بعد الجراحة مقارنةً بذوي التناول اليومي الأقل من مشروبين، خاصةً المضاعفات القلبية الرئوية والانتانية والعصبية.<sup>20</sup> ومع وضوح أهمية تقييم تعاطي الكحول قبل الجراحة، فإن السؤال المباشر عن تواتر وكمية تعاطي الكحول أثناء أخذ القصة يفتقر إلى الحساسية ويُخفق في تحديد ما يصل إلى 50% من المرضى الجراحيين المسيئين لاستعمال الكحول.<sup>21</sup> وتُناقَش لاحقاً أدواتٌ محددة لتقييم تعاطي الكحول والمخاطر المرتبطة به.`
            }
          },
          { type: 'subheading', text: { en: 'Smoking', ar: 'التدخين' } },
          {
            type: 'paragraph',
            html: {
              en: `Smoking is a well-recognized risk factor for perioperative cardiovascular, respiratory, and wound-related complications, and randomized controlled trials have shown that preoperative cessation of tobacco smoking could result in decreased rates of postoperative complications.<sup>22</sup> Smoking tobacco cigarettes, as well as use of nicotine replacements such as chewing gum and transdermal patches, results in systemic nicotine levels. Nicotine causes vasoconstriction through activation of nicotinic receptors in vascular smooth muscle. The resulting microvascular constriction is associated with impaired wound healing. Specifically, smoking has been associated with a significantly increased risk of postoperative wound disruption (OR 1.65, 95% CI 1.56–1.75) and surgical site infection (OR 1.31, 95% CI 1.28–1.34) compared with nonsmoking.<sup>23</sup> Smoking is also associated with an increased risk of postoperative pulmonary complications, and there is a dose-dependent increase in pulmonary complications based on pack-year exposure, with greater than 20 pack-years leading to a significant increase in smoking-related surgical complications.<sup>24</sup> Additionally, postoperative respiratory complications in smokers contribute to marginally higher inpatient costs than in never-smokers (relative cost, 1.04; 95% CI 1.00–1.07).`,
              ar: `التدخين عامل خطرٍ معروف جيداً للمضاعفات القلبية الوعائية والتنفسية والمتعلّقة بالجرح حول الجراحة، وقد أظهرت تجاربُ معشّاة مضبوطة أن الإقلاع عن تدخين التبغ قبل الجراحة قد يؤدّي إلى انخفاض معدّلات المضاعفات بعد الجراحة.<sup>22</sup> وتدخين سجائر التبغ، وكذلك استخدام بدائل النيكوتين كاللبان (العلكة) واللصاقات عبر الجلد، يؤدّي إلى مستويات نيكوتين جهازية. والنيكوتين يُسبّب تقبّضاً وعائياً عبر تنشيط المستقبلات النيكوتينية في العضلات الملساء الوعائية. ويترافق التقبّض الوعائي الدقيق الناتج مع ضعف التئام الجرح. وتحديداً، ارتبط التدخين بزيادةٍ ذات دلالة في خطر تفزّر الجرح بعد الجراحة (OR 1.65، 95% CI 1.56–1.75) وانتان موضع العمل الجراحي (OR 1.31، 95% CI 1.28–1.34) مقارنةً بعدم التدخين.<sup>23</sup> ويرتبط التدخين أيضاً بزيادة خطر المضاعفات الرئوية بعد الجراحة، وثمّة زيادةٌ معتمدة على الجرعة في المضاعفات الرئوية بحسب التعرّض بالـ«عبوة-سنة» (pack-year)، إذ يؤدّي أكثر من 20 عبوة-سنة إلى زيادةٍ ذات دلالة في المضاعفات الجراحية المرتبطة بالتدخين.<sup>24</sup> وإضافةً إلى ذلك، تُسهِم المضاعفات التنفسية بعد الجراحة لدى المدخّنين في تكاليف استشفاءٍ أعلى هامشياً منها لدى من لم يدخّنوا قط (الكلفة النسبية 1.04؛ 95% CI 1.00–1.07).`
            }
          },
          { type: 'subheading', text: { en: 'Medication-Related Factors', ar: 'العوامل المتعلّقة بالأدوية' } },
          {
            type: 'paragraph',
            html: {
              en: `Several medications may influence the outcome of surgery, and appropriate adjustments before, during, and after surgical procedures must be made. In particular, anticoagulant and antiplatelet use receives much attention because it increases the risk of bleeding during surgery. As a generalized consideration, patients with a high risk of bleeding will benefit from anticoagulation interruption, whereas those patients with high thromboembolic risk may benefit from bridging therapy and the shortest period of anticoagulation withdrawal as possible. In these patients, increased attention should be paid to clotting parameters during hospitalization. Corticosteroid use has been shown to suppress the immune system, delay wound healing, and alter endocrine axis. Stress-dose steroid supplementation during the perioperative period may be necessary to prevent adrenal crisis in patients who chronically use steroids. Other medication classes that require close attention are diabetic medications (insulin and oral hypoglycemics, glucagon-like peptide-1 [GLP-1] receptor agonists, and sodium-glucose cotransporter-2 [SGLT2] inhibitors), antihypertensive medications such as angiotensin-converting enzyme inhibitors and β-blockers, psychiatric medications, and those with narrow therapeutic windows such as digoxin.`,
              ar: `قد تؤثّر أدويةٌ عدّة في مُخرَج الجراحة، ويجب إجراء تعديلاتٍ مناسبة قبل الإجراءات الجراحية وأثناءها وبعدها. وعلى وجه الخصوص، يحظى استخدام مضادّات التخثّر ومضادّات الصفيحات باهتمامٍ كبير لأنه يزيد خطر النزف أثناء الجراحة. وكاعتبارٍ عام، يستفيد المرضى ذوو الخطر العالي للنزف من إيقاف مضادّ التخثّر، بينما قد يستفيد المرضى ذوو الخطر الخثاري الانصمامي العالي من المعالجة الجسرية (bridging) وأقصر فترةٍ ممكنة لسحب مضادّ التخثّر. وفي هؤلاء المرضى، ينبغي إيلاء مزيدٍ من الانتباه لمعايير التخثّر أثناء الاستشفاء. وقد ثبت أن استخدام الستيرويدات القشرية يُثبّط الجهاز المناعي، ويؤخّر التئام الجرح، ويُغيّر المحور الصمّاوي. وقد يلزم تعويض الستيرويد بجرعة الكرب (stress-dose) خلال الفترة حول الجراحة للوقاية من النوبة الكظرية في المرضى الذين يستخدمون الستيرويدات بشكلٍ مزمن. ومن أصناف الأدوية الأخرى التي تتطلّب انتباهاً دقيقاً: الأدوية السكرية (الأنسولين وخافضات السكر الفموية، وناهضات مستقبل الببتيد الشبيه بالغلوكاغون-1 [GLP-1]، ومثبّطات الناقل المشترك للصوديوم-غلوكوز-2 [SGLT2])، وخافضات الضغط كمثبّطات الإنزيم المحوّل للأنجيوتنسين وحاصرات بيتا، والأدوية النفسية، وذوات النوافذ العلاجية الضيّقة مثل الديجوكسين.`
            }
          },
          { type: 'subheading', text: { en: 'Anesthesia-Related Risk Factors', ar: 'عوامل الخطر المتعلّقة بالتخدير' } },
          {
            type: 'paragraph',
            html: {
              en: `The type of anesthesia for a surgical procedure can have a significant effect on the overall risk profile for surgery. General anesthesia induces a state of unconsciousness and loss of sensation throughout the entire body and is typically used for more extensive surgical procedures or those that require the patient to be completely still. The main consideration with general anesthesia is the alteration of respiratory and cardiovascular physiology. General anesthesia suppresses respiratory drive and induces loss of spontaneous ventilation through neuromuscular block and depression of mediated reflexes. Even during minor surgeries in otherwise healthy individuals, general anesthetic agents can result in clinically evident changes in hemodynamics. Almost all anesthetic agents inherently possess myocardial depressant properties, though certain agents may obscure this effect through sympathetic stimulation. Additionally, the vasodilatory impact of volatile agents can lead to significant hypotension, especially when combined with their negative inotropic effects. In individuals with preexisting cardiac conditions, these cardiovascular effects of anesthesia become particularly concerning.<sup>25</sup> General anesthesia is also associated with postoperative cognitive changes, and some studies<sup>26</sup> have linked it to postoperative delirium and longer-term cognitive decline in older adults. Although alternative anesthetic protocols such as spinal anesthetic or use of regional and multimodal analgesic techniques have been advocated to reduce some of these risks, these are not uniformly applicable to patients who have comorbidities such as heart failure or need paralysis during surgery.`,
              ar: `قد يكون لنوع التخدير لإجراءٍ جراحي تأثيرٌ كبير في ملمح الخطر الإجمالي للجراحة. فالتخدير العام يُحدِث حالةً من فقدان الوعي وفقدان الإحساس في الجسم كلّه، ويُستخدَم عادةً للإجراءات الجراحية الأوسع أو تلك التي تتطلّب بقاء المريض ساكناً تماماً. والاعتبار الرئيسي مع التخدير العام هو تغيّر الفيزيولوجيا التنفسية والقلبية الوعائية. فالتخدير العام يُثبّط الدافع التنفّسي ويُحدِث فقدان التهوية العفوية عبر الحصار العصبي العضلي وتثبيط المنعكسات المتواسطة. وحتى أثناء الجراحات الصغرى في أفرادٍ أصحّاء، يمكن لعوامل التخدير العام أن تُحدِث تغيّراتٍ واضحة سريرياً في الديناميكا الدموية. وتمتلك جميع عوامل التخدير تقريباً خصائص مُثبِّطة للعضلة القلبية بطبيعتها، وإن كانت عواملُ معيّنة قد تُخفي هذا الأثر عبر التنبيه الودّي. وإضافةً إلى ذلك، يمكن للأثر الموسِّع للأوعية للعوامل الطيّارة أن يؤدّي إلى هبوط ضغطٍ كبير، خاصةً عند اقترانه بآثارها المؤثّرة سلباً في قوة التقلّص. وفي الأفراد ذوي الحالات القلبية السابقة، تصبح هذه الآثار القلبية الوعائية للتخدير مثيرةً للقلق بوجهٍ خاص.<sup>25</sup> ويرتبط التخدير العام أيضاً بتغيّراتٍ معرفية بعد الجراحة، وقد ربطته بعض الدراسات<sup>26</sup> بالهذيان بعد الجراحة والتدهور المعرفي الأطول أمداً في البالغين الأكبر سناً. ومع أنه دُعِي إلى بروتوكولات تخديرٍ بديلة كالتخدير الشوكي أو استخدام تقنيات التسكين الناحي ومتعدّد الوسائط للحدّ من بعض هذه المخاطر، فإن هذه ليست قابلة للتطبيق بشكلٍ موحَّد على المرضى ذوي الأمراض المرافقة كقصور القلب أو الذين يحتاجون شللاً عضلياً أثناء الجراحة.`
            }
          },
          { type: 'subheading', text: { en: 'Procedure-Related Risk Factors', ar: 'عوامل الخطر المتعلّقة بالإجراء' } },
          {
            type: 'paragraph',
            html: {
              en: `High perioperative risk is generally associated with intraperitoneal, intraabdominal, and intrathoracic procedures. In comparison, lower risk is generally associated with peripheral procedures. However, a wide variety of surgical procedures exists within each of these sites, and, as such, individualized evaluation is necessary. Additionally, procedures with increasing operative time and those associated with increased blood loss or large intraoperative fluid shifts are inherently riskier than those without. Increasing surgical complexity, as measured by the surrogate of work relative value units, is associated with increased risk of postoperative complications.<sup>27</sup> Relative value unit assignments are specialty specific and make it harder to compare across different specialties. Operative stress score has been proposed as a measure of surgical risk to allow cross-specialty comparison.<sup>28</sup>`,
              ar: `يرتبط الخطر العالي حول الجراحة عموماً بالإجراءات داخل الصفاق وداخل البطن وداخل الصدر. وبالمقارنة، يرتبط الخطر الأقل عموماً بالإجراءات المحيطية. غير أن طيفاً واسعاً من الإجراءات الجراحية موجودٌ ضمن كلٍّ من هذه المواضع، ولذا يلزم تقييمٌ فردي. وإضافةً إلى ذلك، فإن الإجراءات ذات زمن العملية المتزايد وتلك المرتبطة بزيادة فقد الدم أو تحوّلاتٍ سائلية كبيرة أثناء العملية أخطرُ بطبيعتها من غيرها. وتزايد التعقيد الجراحي، المقيس ببديل وحدات القيمة النسبية للعمل (work RVU)، يرتبط بزيادة خطر المضاعفات بعد الجراحة.<sup>27</sup> وتخصيصات وحدة القيمة النسبية خاصة بالاختصاص وتجعل المقارنة عبر الاختصاصات المختلفة أصعب. وقد اقتُرِحت درجة الكرب العملياتي (operative stress score) مقياساً للخطر الجراحي لإتاحة المقارنة عبر الاختصاصات.<sup>28</sup>`
            }
          }
        ]
      }
      ,
      /* ===================== RISK EVALUATION ===================== */
      {
        id: 'evaluation',
        title: { en: 'Risk Evaluation', ar: 'تقييم الخطر' },
        intro: { en: 'Screening tools across general, cardiac, respiratory, geriatric, and psychosocial domains.', ar: 'أدوات تحرٍّ عبر المجالات العامة والقلبية والتنفسية والشيخوخية والنفسية الاجتماعية.' },
        blocks: [
          {
            type: 'paragraph',
            html: {
              en: `We present a list of common screening tools that may be employed to assess a patient before determining treatment options, such as surgery. Findings on application of these screening tools typically prompt further focused workup, such as invasive testing or referral for evaluation by a specialist. The list presented here is not comprehensive.`,
              ar: `نعرض قائمةً بأدوات التحرّي الشائعة التي قد تُستخدَم لتقييم المريض قبل تحديد خيارات العلاج كالجراحة. وعادةً ما تدفع النتائج عند تطبيق هذه الأدوات إلى استقصاءٍ مركّز إضافي، كاختبارٍ باضع أو إحالةٍ لتقييم اختصاصي. والقائمة المعروضة هنا ليست شاملة.`
            }
          },
          { type: 'subheading', text: { en: 'General — History & Physical Examination', ar: 'عام — القصة والفحص السريري' } },
          {
            type: 'paragraph',
            html: {
              en: `A thorough history and physical examination are important in identifying and understanding possible perioperative risk factors for surgery. History should be focused on the previously mentioned patient-related risk factors, including the elucidation of existing cardiac disease, comorbid conditions, and decreased functional status. Objective examination includes the evaluation of vital signs such as blood pressure, heart rate, oxygen saturation, and BMI. Physical examination focuses on the pathology related to the chief complaint, neurologic assessment, and cardiopulmonary and vascular examination, focusing on risk factors for perioperative complications.`,
              ar: `القصة والفحص السريري الدقيقان مهمّان في تحديد وفهم عوامل الخطر المحتملة حول الجراحة. وينبغي أن تتركّز القصة على عوامل الخطر المتعلّقة بالمريض المذكورة سابقاً، بما في ذلك استجلاء الداء القلبي القائم، والأمراض المرافقة، وتراجع الحالة الوظيفية. ويشمل الفحص الموضوعي تقييم العلامات الحيوية كضغط الدم، ومعدّل القلب، وإشباع الأكسجين، ومشعر كتلة الجسم. ويركّز الفحص السريري على الأمراض المتعلّقة بالشكوى الرئيسية، والتقييم العصبي، والفحص القلبي الرئوي والوعائي، مع التركيز على عوامل خطر المضاعفات حول الجراحة.`
            }
          },
          { type: 'subheading', text: { en: 'Preoperative Laboratory Tests', ar: 'الفحوص المخبرية قبل الجراحة' } },
          {
            type: 'paragraph', hy: '★ لا فحوص روتينية لـ ASA I/II منخفضي الخطر — عالي العائد',
            html: {
              en: `The need for specific laboratory tests before surgery is determined by the patient's medical history, the type of surgery, and the preferences and protocols of the surgical and anesthesia team and healthcare institution. The goal of preoperative testing is to identify any medical issues that might affect the safety and success of the surgical procedure and to optimize the patient's overall health and well-being. Although historically, routine laboratory testing before surgery was considered an important assessment of the fitness of patients for anesthesia and surgery, recent studies have found that the probability of identifying a clinically significant abnormality is low and rarely alters the perioperative and perianesthetic management of the patient.<sup>29-31</sup> For example, one study found that only 0.22% of laboratory testing in the elective surgery population revealed abnormalities that might influence perioperative management.<sup>32</sup> As such, in 2012, the ASA published guidelines recommending against routine preoperative laboratory testing for ASA class I and II patients undergoing low-risk procedures to reduce unnecessary medical expenditures, although deimplementation of routine laboratory testing has been slowly adopted.<sup>33,34</sup>`,
              ar: `تتحدّد الحاجة إلى فحوصٍ مخبرية محددة قبل الجراحة بحسب القصة المرضية للمريض، ونوع الجراحة، وتفضيلات وبروتوكولات فريق الجراحة والتخدير والمنشأة الصحية. والهدف من الفحص قبل الجراحة هو تحديد أي مشكلاتٍ طبية قد تؤثّر في سلامة الإجراء ونجاحه وتحسين صحة المريض العامة وعافيته. ومع أن الفحص المخبري الروتيني قبل الجراحة اعتُبر تاريخياً تقييماً مهماً للياقة المرضى للتخدير والجراحة، وجدت دراساتٌ حديثة أن احتمال تحديد شذوذٍ ذي دلالةٍ سريرية منخفض ونادراً ما يُغيّر التدبير حول الجراحة وحول التخدير.<sup>29-31</sup> فمثلاً، وجدت دراسةٌ أن 0.22% فقط من الفحوص المخبرية في مجتمع الجراحة الانتخابية كشفت شذوذاتٍ قد تؤثّر في التدبير.<sup>32</sup> ولذلك، نشرت ASA عام 2012 إرشاداتٍ توصي بعدم إجراء فحوصٍ مخبرية روتينية قبل الجراحة لمرضى ASA صنف I وII الخاضعين لإجراءاتٍ منخفضة الخطر للحدّ من النفقات الطبية غير الضرورية، وإن كان التخلّي عن الفحص المخبري الروتيني قد تُبنّي ببطء.<sup>33,34</sup>`
            }
          },
          { type: 'subheading', text: { en: 'Cardiac-Specific Evaluation', ar: 'التقييم القلبي النوعي' } },
          {
            type: 'paragraph',
            html: {
              en: `Patients undergoing both cardiac and noncardiac surgery are at risk of postoperative cardiac adverse events. Within the scope of this chapter, we will focus on the evaluation and risk stratification of patients undergoing noncardiac surgery. It has been estimated that cardiac adverse events are responsible for roughly one-half of all mortality experienced by patients undergoing noncardiac surgery. These complications include myocardial infarction (MI), acute heart failure, hemodynamically relevant arrhythmias, and cardiac arrest or cardiovascular death.<sup>35</sup> Existing cardiovascular disease is a major risk factor for periprocedural cardiac adverse events, including ischemic heart disease (e.g., history of MI, angina pectoris), heart failure, cardiomyopathy, valvular heart disease, and significant arrhythmias. As such, some patients may benefit from cardiac-specific preprocedural evaluation and intervention such as medical optimization of arrhythmias, heart failure and pulmonary hypertension or coronary stenting, aortic valve replacement, or ascending thoracic aortic aneurysm repair.`,
              ar: `المرضى الخاضعون للجراحة القلبية وغير القلبية معاً معرّضون لأحداثٍ قلبية ضائرة بعد الجراحة. وضمن نطاق هذا الفصل، سنركّز على تقييم وتصنيف خطر المرضى الخاضعين للجراحة غير القلبية. وقد قُدِّر أن الأحداث القلبية الضائرة مسؤولةٌ عن نحو نصف جميع الوفيات لدى المرضى الخاضعين للجراحة غير القلبية. وتشمل هذه المضاعفات احتشاء العضلة القلبية (MI)، وقصور القلب الحاد، واللانظميات ذات الدلالة الديناميكية الدموية، والسكتة القلبية أو الوفاة القلبية الوعائية.<sup>35</sup> والداء القلبي الوعائي القائم عامل خطرٍ رئيسي للأحداث القلبية الضائرة حول الإجراء، بما في ذلك الداء القلبي الإقفاري (مثل قصة MI، والذبحة الصدرية)، وقصور القلب، واعتلال العضلة القلبية، والداء الصمّامي القلبي، واللانظميات المهمة. ولذلك، قد يستفيد بعض المرضى من تقييمٍ وتدخّلٍ قلبيٍّ نوعيٍّ قبل الإجراء كالتحسين الدوائي للانظميات وقصور القلب وفرط الضغط الرئوي، أو الدعامة الإكليلية، أو استبدال الصمّام الأبهري، أو إصلاح أمّ دم الأبهر الصدري الصاعد.`
            }
          },
          { type: 'subheading', text: { en: 'Electrocardiogram (ECG)', ar: 'تخطيط القلب الكهربائي (ECG)' } },
          {
            type: 'paragraph',
            html: {
              en: `Electrocardiograms (ECGs) are commonly used as part of preoperative evaluation to assess a patient's cardiovascular health. However, the decision to perform an ECG before surgery depends on several factors, including the patient's medical history, the type of surgery being planned, and the presence of risk factors for heart disease. The specific criteria for when to order an ECG can vary among healthcare providers and institutions. In general, ECG should be considered for patients with comorbid cardiac conditions, including those with a known history of heart disease (such as coronary artery disease, heart failure, or arrhythmias), or for patients with clinical risk factors such as a history of smoking, hypertension, diabetes, obesity, and a family history of heart disease. Additionally, one should consider obtaining a preoperative ECG in patients with symptoms such as chest pain, shortness of breath, palpitations, or unexplained syncope (fainting). The 2014 American College of Cardiology and American Heart Association guidelines do not recommend routinely performing a preoperative ECG in patients who undergo low-risk surgery, which includes endoscopic and superficial procedures, cataract surgery, and breast surgery.<sup>36</sup>`,
              ar: `تُستخدَم تخطيطات القلب الكهربائية (ECGs) شائعاً ضمن التقييم قبل الجراحة لتقييم صحة المريض القلبية الوعائية. غير أن قرار إجراء ECG قبل الجراحة يعتمد على عدّة عوامل، منها القصة المرضية، ونوع الجراحة المخطّطة، ووجود عوامل خطرٍ للداء القلبي. وقد تتباين المعايير المحددة لوقت طلب ECG بين مقدّمي الرعاية والمؤسسات. وعموماً، ينبغي النظر في ECG للمرضى ذوي الحالات القلبية المرافقة، بمن فيهم ذوو القصة المعروفة للداء القلبي (كداء الشرايين الإكليلية، أو قصور القلب، أو اللانظميات)، أو للمرضى ذوي عوامل الخطر السريرية كقصة التدخين، وارتفاع الضغط، والسكري، والبدانة، والقصة العائلية للداء القلبي. وإضافةً إلى ذلك، ينبغي النظر في الحصول على ECG قبل الجراحة في المرضى ذوي أعراضٍ كألم الصدر، وضيق النفس، والخفقان، أو الغشي غير المُفسَّر. ولا توصي إرشادات الكلية الأمريكية لأمراض القلب وجمعية القلب الأمريكية لعام 2014 بإجراء ECG روتينياً قبل الجراحة في المرضى الخاضعين لجراحةٍ منخفضة الخطر، التي تشمل الإجراءات التنظيرية والسطحية، وجراحة الساد، وجراحة الثدي.<sup>36</sup>`
            }
          },
          { type: 'subheading', text: { en: 'Cardiac Stress Test', ar: 'اختبار الجهد القلبي' } },
          {
            type: 'paragraph',
            html: {
              en: `A cardiac stress test, including exercise and pharmacologic stress tests, may be warranted for certain patients before surgery, especially when there are concerns about cardiovascular health. As with many of the factors previously mentioned, the decision to perform a cardiac stress test before surgery is typically made on a case-by-case basis by the patient's surgeon, primary care provider, or cardiologist. In particular, a cardiac stress test may be recommended if the patient has a history of cardiovascular disease or risk factors for heart disease. This includes individuals with a history of angina, heart attack, coronary artery disease, heart failure, or significant arrhythmias. Similarly, older patients, typically over the age of 70, or patients with symptoms suggestive of underlying heart disease, such as chest pain, shortness of breath, poor functional status, or unexplained syncope, may be candidates for preoperative stress testing.`,
              ar: `قد يُستطبّ اختبار الجهد القلبي، بما فيه اختبارات الجهد التمريني والدوائي، لبعض المرضى قبل الجراحة، خاصةً عند وجود مخاوف بشأن الصحة القلبية الوعائية. وكما في كثيرٍ من العوامل المذكورة سابقاً، يُتَّخذ قرار إجراء اختبار الجهد القلبي قبل الجراحة عادةً حالةً بحالة من جرّاح المريض أو مقدّم الرعاية الأولية أو طبيب القلب. وعلى وجه الخصوص، قد يُوصى باختبار الجهد القلبي إذا كانت للمريض قصة داءٍ قلبي وعائي أو عوامل خطرٍ للداء القلبي. ويشمل ذلك الأفراد ذوي قصة الذبحة، والنوبة القلبية، وداء الشرايين الإكليلية، وقصور القلب، أو اللانظميات المهمة. وبالمثل، قد يكون المرضى الأكبر سناً — عادةً فوق 70 عاماً — أو المرضى ذوو الأعراض المُوحية بداءٍ قلبي كامن، كألم الصدر وضيق النفس وضعف الحالة الوظيفية أو الغشي غير المُفسَّر، مرشّحين لاختبار الجهد قبل الجراحة.`
            }
          },
          { type: 'subheading', text: { en: 'Echocardiogram', ar: 'تخطيط صدى القلب (الإيكو)' } },
          {
            type: 'paragraph',
            html: {
              en: `A preoperative echocardiogram, also known as a preoperative cardiac ultrasound or echocardiography, may be indicated for patients before surgery when there are concerns about their heart function and structure. The decision to perform a preoperative echocardiogram is typically made on a case-by-case basis by the patient's healthcare provider and surgical team. In general, resting echocardiography may be appropriate in cases where there is a notable murmur to evaluate valve function and in patients with suspected heart failure or with unexplained dyspnea to assess left ventricular function and pulmonary hypertension. Patients who have significant left ventricular systolic dysfunction, left ventricular outflow tract obstruction, or severe valvular heart disease may be more prone to the development of postoperative heart failure. Patients with pulmonary hypertension may be at increased risk of heart failure after anatomic lung resection.`,
              ar: `قد يُستطبّ تخطيط صدى القلب قبل الجراحة — المعروف أيضاً بإيكو القلب — للمرضى قبل الجراحة عند وجود مخاوف بشأن وظيفة قلبهم وبنيته. ويُتَّخذ قرار إجرائه عادةً حالةً بحالة من مقدّم الرعاية والفريق الجراحي. وعموماً، قد يكون إيكو القلب في الراحة مناسباً في الحالات التي توجد فيها نفخةٌ ملحوظة لتقييم وظيفة الصمّام، وفي المرضى المشتبه بقصور قلبهم أو ذوي ضيق النفس غير المُفسَّر لتقييم وظيفة البطين الأيسر وفرط الضغط الرئوي. والمرضى ذوو الخلل الانقباضي المهم للبطين الأيسر، أو انسداد مسير الجريان للبطين الأيسر، أو الداء الصمّامي الشديد، قد يكونون أكثر عرضةً لتطوّر قصور القلب بعد الجراحة. والمرضى المصابون بفرط الضغط الرئوي قد يكونون أكثر عرضةً لقصور القلب بعد استئصال رئةٍ تشريحي.`
            }
          },
          { type: 'subheading', text: { en: 'Cardiopulmonary Exercise Testing (CPET)', ar: 'اختبار الجهد القلبي الرئوي (CPET)' } },
          {
            type: 'paragraph',
            html: {
              en: `Cardiopulmonary exercise testing (CPET), also referred to as VO2 oxygen consumption testing, is an important clinical tool for evaluating the objective exercise capacity and functional status of patients. Functionally, it is a noninvasive, dynamic physiologic overview of a patient's status that integrates the exercise response across the pulmonary, cardiovascular, and skeletal muscle systems and therefore accounts for aspects that are not adequately captured by assessing individual organ system functions.<sup>37</sup> Many different protocols are used for CPET, including both bicycle and treadmill protocols. During the exercise, which is symptom limited, a patient's respiratory oxygen uptake (VO2), carbon dioxide production (VCO2), and ventilation are measured. CPET has the ability to differentiate between a typical and an anomalous exercise response, which enables referral for further procedures with enhanced diagnostic precision, such as further cardiac or pulmonary evaluation. As such, CPET is recommended as one of the initial assessments for evaluating exercise intolerance.`,
              ar: `اختبار الجهد القلبي الرئوي (CPET)، المُشار إليه أيضاً باختبار استهلاك الأكسجين VO2، أداةٌ سريرية مهمة لتقييم سعة التمرين الموضوعية والحالة الوظيفية للمرضى. ووظيفياً، هو لمحةٌ فيزيولوجية ديناميكية غير باضعة لحالة المريض تدمج استجابة التمرين عبر الأجهزة الرئوية والقلبية الوعائية والعضلية الهيكلية، ومن ثمّ يراعي جوانبَ لا تُلتقَط بكفايةٍ بتقييم وظائف أجهزة الأعضاء منفردة.<sup>37</sup> وتُستخدَم بروتوكولاتٌ مختلفة كثيرة لـ CPET، تشمل بروتوكولات الدرّاجة وجهاز المشي معاً. وأثناء التمرين، المحدود بالأعراض، يُقاس امتصاص الأكسجين التنفّسي للمريض (VO2)، وإنتاج ثنائي أكسيد الكربون (VCO2)، والتهوية. ولـ CPET القدرة على التمييز بين استجابة تمرينٍ نمطية وأخرى شاذّة، مما يتيح الإحالة لإجراءاتٍ إضافية بدقّةٍ تشخيصية مُعزَّزة، كتقييمٍ قلبي أو رئوي إضافي. ولذلك يُوصى بـ CPET كأحد التقييمات الأولية لتقييم عدم تحمّل التمرين.`
            }
          },
          { type: 'subheading', text: { en: 'Metabolic Equivalent of Task (MET)', ar: 'المكافئ الاستقلابي للجهد (MET)' } },
          {
            type: 'paragraph', hy: '★ MET — تعريف وعتبة 4 — عالي العائد',
            html: {
              en: `The preoperative evaluation of the metabolic equivalent of task (MET) is a straightforward clinical assessment of an individual's functional capacity or exercise tolerance. One MET is defined as resting metabolic rate in a sitting position, representing the amount of oxygen consumed at rest (approximately 3.5 mL O2/kg/min or 1.2 kcal/min for a 70-kg person).<sup>38</sup> The maximum amount of metabolic work that an individual can perform corresponds to overall cardiovascular fitness. A meta-analysis demonstrated that for healthy individuals, the ability to generate each additional MET correlated with a 13% decrease in the likelihood of all-cause mortality and a 15% decrease in the risk of long-term coronary heart/cardiovascular disease events.<sup>39</sup> In the clinical setting, a patient's maximum METs can be simply assessed by asking them for a description of their physical activities. For example, patients who can perform light housework are able to generate 2 to 3 METs, and those who can climb stairs generate 4 METs (Fig. 4.1). Traditionally, those patients who are unable to perform >4 METs of activity are considered to have poor functional status, and it has been well documented that patients with low METs are at increased risk for perioperative morbidity and mortality.<sup>40</sup> Patients with low METs upon testing may benefit from further evaluation through specialty consultation, for example, with cardiologists or pulmonologists.`,
              ar: `التقييم قبل الجراحة للمكافئ الاستقلابي للجهد (MET) تقييمٌ سريري مباشر للسعة الوظيفية أو تحمّل التمرين لدى الفرد. ويُعرَّف الـ MET الواحد بمعدّل الاستقلاب في الراحة في وضعية الجلوس، ممثّلاً كمية الأكسجين المُستهلَكة في الراحة (نحو 3.5 مل O2/كغ/د أو 1.2 كيلوكالوري/د لشخصٍ وزنه 70 كغ).<sup>38</sup> والحد الأقصى من العمل الاستقلابي الذي يستطيع الفرد أداءه يقابل اللياقة القلبية الوعائية الإجمالية. وأظهر تحليلٌ تلوي أن القدرة على توليد كل MET إضافي لدى الأصحّاء ارتبطت بانخفاضٍ بنسبة 13% في احتمال الوفاة لكل الأسباب وانخفاضٍ بنسبة 15% في خطر أحداث القلب الإكليلي/الداء القلبي الوعائي طويلة الأمد.<sup>39</sup> وفي البيئة السريرية، يمكن تقييم أقصى METs للمريض ببساطةٍ بسؤاله عن وصفٍ لأنشطته البدنية. فمثلاً، المرضى القادرون على الأعمال المنزلية الخفيفة يستطيعون توليد 2 إلى 3 METs، والقادرون على صعود الدرج يولّدون 4 METs (الشكل 4.1). وتقليدياً، يُعتبَر المرضى العاجزون عن أداء أكثر من 4 METs من النشاط ذوي حالةٍ وظيفية ضعيفة، وقد وُثِّق جيداً أن المرضى ذوي الـ METs المنخفضة معرّضون لخطرٍ متزايد للمراضة والوفيات حول الجراحة.<sup>40</sup> والمرضى ذوو الـ METs المنخفضة عند الاختبار قد يستفيدون من تقييمٍ إضافي باستشارةٍ اختصاصية، مثلاً مع أطباء القلب أو الرئة.`
            }
          },
          {
            type: 'info-box', variant: 'default',
            html: {
              en: `<strong>Fig. 4.1 — Metabolic equivalents of task (METs).</strong> <em>1 MET:</em> reading, watching TV, eating, getting dressed. <em>2–3 METs:</em> walking 3 km/hr, light housework. <em>4 METs:</em> climbing stairs, heavy chores, golf, dance. <em>>10 METs:</em> heavy exercise, tennis, soccer.`,
              ar: `<strong>الشكل 4.1 — المكافئات الاستقلابية للجهد (METs).</strong> <em>1 MET:</em> القراءة، مشاهدة التلفاز, الأكل، ارتداء الملابس. <em>2–3 METs:</em> المشي 3 كم/سا، الأعمال المنزلية الخفيفة. <em>4 METs:</em> صعود الدرج، الأعمال الشاقّة، الغولف، الرقص. <em>>10 METs:</em> التمرين الشاقّ، التنس، كرة القدم.`
            }
          },
          { type: 'subheading', text: { en: 'Cardiac Laboratory Tests', ar: 'الفحوص المخبرية القلبية' } },
          {
            type: 'paragraph',
            html: {
              en: `As with generalized laboratory tests, obtaining preoperative cardiac laboratory testing should be based on positive clinical history or suspicion by the surgical and anesthesia team. Routine use of biomarkers such as B-type natriuretic peptide (BNP) or troponin is not recommended, as their use for preoperative risk stratification has not yet been associated with improved clinical outcomes. However, BNP in particular may be helpful for guiding preoperative workup in patients for whom the decision to undergo further preoperative cardiac testing is unclear. In this setting, a low BNP/aminoterminal pro BNP (N-terminal pro-BNP [NT-proBNP]) value may suggest that the patient's risk is relatively low. A higher level would warrant additional workup, discussion, and shared decision-making between the patient, surgeon, and consultant. A meta-analysis of 18 studies examining the prognostic value of BNP for noncardiac surgery demonstrated that BNP ≥92 ng/L was associated with increased risk of cardiac death or nonfatal MI.<sup>41</sup> Regarding troponin, the American Heart Association guidelines do recommend obtaining a preoperative troponin level, and most clinicians do not routinely order them. However, the 2022 European Society of Cardiology guidelines recommend obtaining preoperative troponins in patients >65 years old or those with cardiac risk factors undergoing intermediate- to high-risk surgery.<sup>42</sup>`,
              ar: `كما في الفحوص المخبرية العامة، ينبغي أن يستند الحصول على الفحص المخبري القلبي قبل الجراحة إلى قصةٍ سريرية إيجابية أو اشتباهٍ من فريق الجراحة والتخدير. ولا يُوصى بالاستخدام الروتيني لواسماتٍ حيوية كالببتيد المُدِرّ للصوديوم من النوع B (BNP) أو التروبونين، إذ لم يرتبط استخدامها لتصنيف الخطر قبل الجراحة بتحسّن المخرَجات السريرية بعد. غير أن BNP خاصةً قد يكون مفيداً لتوجيه الاستقصاء قبل الجراحة في المرضى الذين يكون قرار خضوعهم لمزيدٍ من الفحص القلبي غير واضح. وفي هذا السياق، قد تُشير قيمة BNP/الجزء الأميني الطرفي السليف (NT-proBNP) المنخفضة إلى أن خطر المريض منخفضٌ نسبياً. والمستوى الأعلى يستوجب استقصاءً إضافياً ونقاشاً واتخاذ قرارٍ مشترك بين المريض والجرّاح والاستشاري. وأظهر تحليلٌ تلوي لـ18 دراسة فحصت القيمة الإنذارية لـ BNP في الجراحة غير القلبية أن BNP ≥92 نانوغرام/لتر ارتبط بزيادة خطر الوفاة القلبية أو احتشاء العضلة القلبية غير المميت.<sup>41</sup> وفيما يخصّ التروبونين، توصي إرشادات جمعية القلب الأمريكية بالحصول على مستوى تروبونين قبل الجراحة، ومعظم الأطباء لا يطلبونه روتينياً. غير أن إرشادات الجمعية الأوروبية لأمراض القلب لعام 2022 توصي بالحصول على تروبونين قبل الجراحة في المرضى فوق 65 عاماً أو ذوي عوامل الخطر القلبية الخاضعين لجراحةٍ متوسطة إلى عالية الخطر.<sup>42</sup>`
            }
          },
          { type: 'subheading', text: { en: 'Respiratory-Specific Evaluation', ar: 'التقييم التنفسي النوعي' } },
          {
            type: 'paragraph',
            html: {
              en: `Postoperative pulmonary complications significantly contribute to both the mortality and complication rates associated with surgical procedures. These complications include atelectasis, pneumonia, acute respiratory distress syndrome, and respiratory failure. Prior reports have indicated that 5% to 10% of all surgical patients and 9% to 40% of those undergoing abdominal surgery encounter postoperative pulmonary complications.<sup>43</sup> However, the definition of what constitutes such complications has varied considerably in previous studies. Patients who have preexisting pulmonary conditions, such as sleep apnea, are at increased risk for respiratory complications after surgery.<sup>44</sup> As such, patients with existing disease may benefit from undergoing respiratory-specific evaluation before surgery.`,
              ar: `تُسهِم المضاعفات الرئوية بعد الجراحة بشكلٍ كبير في معدّلات الوفيات والمضاعفات المرتبطة بالإجراءات الجراحية. وتشمل هذه المضاعفات الانخماص، وذات الرئة، ومتلازمة الضائقة التنفسية الحادة، والقصور التنفّسي. وأشارت تقارير سابقة إلى أن 5% إلى 10% من جميع المرضى الجراحيين و9% إلى 40% من الخاضعين لجراحة البطن يواجهون مضاعفاتٍ رئوية بعد الجراحة.<sup>43</sup> غير أن تعريف ما يُشكّل هذه المضاعفات تباين تبايناً كبيراً في الدراسات السابقة. والمرضى ذوو الحالات الرئوية السابقة، كانقطاع النفس النومي، معرّضون لخطرٍ متزايد للمضاعفات التنفسية بعد الجراحة.<sup>44</sup> ولذلك، قد يستفيد المرضى ذوو المرض القائم من الخضوع لتقييمٍ تنفّسي نوعي قبل الجراحة.`
            }
          },
          { type: 'subheading', text: { en: 'Hypoxia and Hypercarbia', ar: 'نقص الأكسجة وفرط ثنائي أكسيد الكربون' } },
          {
            type: 'paragraph',
            html: {
              en: `Assessment of oxygen saturation (SpO2) through oximetry is important, particularly before high-risk surgery. In particular the Assess Respiratory Risk in Surgical Patients in Catalonia (ARISCAT) risk index and the Gupta Calculator for Postoperative Respiratory Failure incorporate this measurement into risk stratification and are discussed further later. Although arterial blood gas (ABG) analysis is not commonly necessary in routine preoperative assessments, there are instances where it may be considered based on clinical indicators. In general, patients with hypercapnia are often identified based on established clinical risk factors, such as severe COPD or neuromuscular disease, rather than by routine ABG before surgery. It has been suggested that patients with a PaCO2 >45 mm Hg have increased postoperative pulmonary complications, although this is likely related to their severe COPD.<sup>45</sup>`,
              ar: `تقييم إشباع الأكسجين (SpO2) بمقياس التأكسج مهمٌّ، خاصةً قبل الجراحة عالية الخطر. وعلى وجه الخصوص، يُدمِج مشعر خطر «تقييم الخطر التنفّسي في المرضى الجراحيين في كاتالونيا» (ARISCAT) وحاسبة Gupta للقصور التنفّسي بعد الجراحة هذا القياس في تصنيف الخطر، ويُناقَشان لاحقاً. ومع أن تحليل غازات الدم الشرياني (ABG) ليس ضرورياً عادةً في التقييمات الروتينية قبل الجراحة، توجد حالاتٌ قد يُنظَر فيه فيها بناءً على مؤشّراتٍ سريرية. وعموماً، غالباً ما يُحدَّد المرضى المصابون بفرط ثنائي أكسيد الكربون بناءً على عوامل خطرٍ سريرية راسخة، كالـ COPD الشديد أو الداء العصبي العضلي، لا بـ ABG روتيني قبل الجراحة. وقد اقتُرِح أن المرضى ذوي PaCO2 >45 ملم زئبق لديهم مضاعفاتٌ رئوية متزايدة بعد الجراحة، وإن كان هذا على الأرجح متعلّقاً بـ COPD الشديد لديهم.<sup>45</sup>`
            }
          },
          { type: 'subheading', text: { en: 'Pulmonary Function Testing (PFTs)', ar: 'اختبارات الوظيفة الرئوية (PFTs)' } },
          {
            type: 'paragraph',
            html: {
              en: `Pulmonary function tests (PFTs) are generally not considered necessary for the majority of patients undergoing extrathoracic surgery because studies have found that PFTs do not consistently predict pulmonary complications in patients undergoing abdominal surgery.<sup>46</sup> In most patients, PFTs simply confirm the clinical impression garnered from history taking and physical examination without significantly enhancing risk estimation. PFTs should be considered for patients with COPD or asthma if clinical evaluation cannot determine the patient's optimal baseline or disease severity. PFTs may also be considered in patients for whom history taking reveals severe unexplained dyspnea or exercise intolerance. In such cases, PFT results may help diagnose issues such as cardiac disease or deconditioning and affect preoperative management. Previous reviews have suggested forced expiratory volume in 1 second (FEV1) <70% predicted, forced vital capacity (FVC) <70% predicted, and FEV1/FVC ratio <0.65 are all correlated with increased risk.<sup>46</sup>`,
              ar: `لا تُعَدّ اختبارات الوظيفة الرئوية (PFTs) عموماً ضرورية لغالبية المرضى الخاضعين لجراحةٍ خارج الصدر لأن الدراسات وجدت أنها لا تتنبّأ باتّساقٍ بالمضاعفات الرئوية في مرضى جراحة البطن.<sup>46</sup> وفي معظم المرضى، تؤكّد PFTs ببساطةٍ الانطباع السريري المُستمدّ من أخذ القصة والفحص دون تعزيز تقدير الخطر بشكلٍ ملموس. وينبغي النظر في PFTs لمرضى COPD أو الربو إذا تعذّر على التقييم السريري تحديد الأساس الأمثل للمريض أو شدّة المرض. وقد يُنظَر في PFTs أيضاً في المرضى الذين يكشف أخذ القصة لديهم عن ضيق نفسٍ شديد غير مُفسَّر أو عدم تحمّلٍ للتمرين. وفي هذه الحالات، قد تساعد نتائج PFT على تشخيص مشكلاتٍ كالداء القلبي أو فقدان اللياقة وتؤثّر في التدبير قبل الجراحة. وقد اقترحت مراجعاتٌ سابقة أن الحجم الزفيري القسري في الثانية الأولى (FEV1) <70% من المتوقَّع، والسعة الحيوية القسرية (FVC) <70% من المتوقَّع، ونسبة FEV1/FVC <0.65، كلّها مرتبطة بزيادة الخطر.<sup>46</sup>`
            }
          },
          { type: 'subheading', text: { en: 'Chest Radiograph', ar: 'صورة الصدر الشعاعية' } },
          {
            type: 'paragraph',
            html: {
              en: `Generally, routine chest radiographs are not recommended as part of the workup for existing pulmonary disease unless there are indications of undiagnosed or unstable cardiopulmonary conditions, such as new or worsening exertional dyspnea, wheezing, angina, orthopnea, lower extremity edema, hypoxemia, rales/rhonchi, or the presence of a heart murmur.`,
              ar: `عموماً، لا يُوصى بصور الصدر الشعاعية الروتينية ضمن استقصاء الداء الرئوي القائم ما لم تكن هناك دلائلُ على حالاتٍ قلبية رئوية غير مشخّصة أو غير مستقرة، كضيق نفسٍ جهدي جديد أو متفاقم، أو وزيز، أو ذبحة، أو ضيق نفسٍ اضطجاعي، أو وذمة الطرفين السفليين، أو نقص أكسجة الدم، أو خراخر/خراخر فقاعية، أو وجود نفخةٍ قلبية.`
            }
          },
          { type: 'subheading', text: { en: 'Geriatric-Specific Evaluation', ar: 'التقييم النوعي للمسنّين' } },
          {
            type: 'paragraph',
            html: {
              en: `Older adults (≥65 years of age) account for a disproportionately large number of all surgical procedures performed in the United States. Although increasing age is a risk factor for perioperative mortality, comorbidity burden and the invasiveness of the planned surgical procedure are the most important predictors. However, geriatric conditions such as functional or cognitive impairment are frequently unrecognized or inadequately addressed in the perioperative period. Identifying geriatric conditions by performing a geriatric assessment can help clinicians manage these conditions and prevent or delay their complications.`,
              ar: `يُشكّل البالغون الأكبر سناً (≥65 عاماً) عدداً كبيراً وغير متناسب من جميع الإجراءات الجراحية المُجراة في الولايات المتحدة. ومع أن ازدياد العمر عامل خطرٍ للوفيات حول الجراحة، فإن عبء الأمراض المرافقة ومدى بَضْع (توغّل) الإجراء المخطّط هما أهمّ المُنبئات. غير أن الحالات الشيخوخية كالخلل الوظيفي أو المعرفي كثيراً ما تكون غير مُتعرَّف عليها أو غير معالَجة بكفايةٍ في الفترة حول الجراحة. وتحديد الحالات الشيخوخية بإجراء تقييمٍ شيخوخي يمكن أن يساعد الأطباء على تدبير هذه الحالات والوقاية من مضاعفاتها أو تأخيرها.`
            }
          },
          { type: 'subheading', text: { en: 'Comprehensive Geriatric Assessment (CGA)', ar: 'التقييم الشيخوخي الشامل (CGA)' } },
          {
            type: 'paragraph',
            html: {
              en: `A comprehensive geriatric assessment (CGA) is a diagnostic process often performed by an intensive multidisciplinary team aimed at identifying medical, psychosocial, and functional limitations of older patients to develop an actionable, coordinated plan to maximize overall health with aging. The core components of the CGA are cognition, mood, functional capacity, fall risk, polypharmacy, social support, financial concerns, goals of care, and advanced care preferences. Although the principles and processes of the CGA are generally used to evaluate community-dwelling older patients with functional disability, frailty, increased fall risk, cognitive decline, depression, or those at high risk for high healthcare utilization, they are being increasingly applied in the evaluation of fitness for surgery.<sup>47</sup>`,
              ar: `التقييم الشيخوخي الشامل (CGA) عمليةٌ تشخيصية كثيراً ما يجريها فريقٌ مكثّف متعدّد التخصصات بهدف تحديد القيود الطبية والنفسية الاجتماعية والوظيفية للمرضى الأكبر سناً لوضع خطةٍ منسّقة قابلة للتنفيذ لتعظيم الصحة الإجمالية مع التقدّم في العمر. والمكوّنات الأساسية لـ CGA هي: الإدراك، والمزاج، والسعة الوظيفية، وخطر السقوط، وتعدّد الأدوية، والدعم الاجتماعي، والمخاوف المالية، وأهداف الرعاية، وتفضيلات الرعاية المتقدّمة. ومع أن مبادئ CGA وعملياته تُستخدَم عموماً لتقييم المرضى الأكبر سناً المقيمين في المجتمع ذوي الإعاقة الوظيفية، أو الهشاشة، أو زيادة خطر السقوط، أو التدهور المعرفي، أو الاكتئاب، أو المعرّضين لخطرٍ عالٍ من الاستخدام المرتفع للرعاية الصحية، فإنها تُطبَّق على نحوٍ متزايد في تقييم اللياقة للجراحة.<sup>47</sup>`
            }
          },
          { type: 'subheading', text: { en: 'Mini-Cog', ar: 'اختبار Mini-Cog' } },
          {
            type: 'paragraph',
            html: {
              en: `The Mini-Cog is a brief cognitive screening tool that was developed as a quick and effective way to identify individuals who may have cognitive impairment. The test consists of two parts: the three-item recall and the clock drawing task. The individual is first presented with three unrelated words and asked to remember them; then they are asked to draw the face of a clock, including all the numbers and setting the hands to a specific time. The scoring system is simple. One point is given for each word correctly recalled from the three-item recall task, and one point is given for a correct clock drawing. A total score of three indicates normal cognitive function, whereas a lower score may suggest cognitive impairment. It is important to note that the Mini-Cog is a screening tool and not a diagnostic tool. If the results of the Mini-Cog suggest cognitive impairment, further evaluation by a healthcare professional is typically recommended to determine the cause and extent of cognitive decline.`,
              ar: `اختبار Mini-Cog أداة تحرٍّ معرفية وجيزة طُوِّرت كوسيلةٍ سريعة وفعّالة لتحديد الأفراد الذين قد يكون لديهم خللٌ معرفي. ويتألّف الاختبار من جزأين: تذكّر ثلاث كلماتٍ ومهمة رسم الساعة. يُعرَض على الفرد أولاً ثلاث كلماتٍ غير مترابطة ويُطلَب منه تذكّرها؛ ثم يُطلَب منه رسم وجه ساعةٍ يتضمّن جميع الأرقام وضبط العقارب على وقتٍ محدّد. ونظام التسجيل بسيط: نقطةٌ لكل كلمةٍ تُستعاد بشكلٍ صحيح من مهمة تذكّر الكلمات الثلاث، ونقطةٌ لرسم ساعةٍ صحيح. والدرجة الكلّية «ثلاثة» تُشير إلى وظيفةٍ معرفية طبيعية، بينما قد تُشير درجةٌ أقل إلى خللٍ معرفي. ومن المهم ملاحظة أن Mini-Cog أداة تحرٍّ لا أداة تشخيص. وإذا أشارت نتائجه إلى خللٍ معرفي، يُوصى عادةً بتقييمٍ إضافي من مهنيٍّ صحي لتحديد سبب التدهور المعرفي ومداه.`
            }
          },
          { type: 'subheading', text: { en: 'Montreal Cognitive Assessment (MoCA)', ar: 'تقييم مونتريال المعرفي (MoCA)' } },
          {
            type: 'paragraph',
            html: {
              en: `The Montreal Cognitive Assessment (MoCA) is a more extensive, widely used screening tool designed to assess several domains of cognitive function, including memory, attention, language, and visuospatial skills. It was developed to detect mild cognitive impairment and early stages of dementia, particularly Alzheimer disease. The MoCA consists of several tasks and questions covering different cognitive domains. To test visuospatial and executive functioning, tasks involve drawing a specific shape, connecting numbered dots, or copying a cube. Naming is tested by showing various animals and asking the patient to name them within a specific time limit. Memory is tested by asking patients to recall a list of words. The domain of attention and concentration is assessed by having patients perform tasks such as serial subtraction. Language is assessed using sentence repetition and verbal fluency. For abstraction, patients are asked to interpret common proverbs. The maximum score on the MoCA is 30 points, with a score of 26 or above generally considered normal. However, interpretation may vary based on factors such as age and education level. Lower scores may suggest cognitive impairment, and individuals with lower scores are often recommended for further evaluation. It is important to note that although the MoCA is a valuable tool for detecting cognitive impairment, a comprehensive assessment by a healthcare professional is necessary for a definitive diagnosis and appropriate management.`,
              ar: `تقييم مونتريال المعرفي (MoCA) أداة تحرٍّ أوسع وأكثر استخداماً صُمّمت لتقييم عدّة مجالاتٍ من الوظيفة المعرفية، منها الذاكرة، والانتباه، واللغة، والمهارات البصرية المكانية. وطُوِّر لكشف الخلل المعرفي الخفيف والمراحل المبكّرة للخرف، خاصةً داء ألزهايمر. ويتألّف MoCA من عدّة مهامَّ وأسئلة تغطّي مجالاتٍ معرفية مختلفة. ولاختبار الأداء البصري المكاني والتنفيذي، تتضمّن المهام رسم شكلٍ محدّد، أو وصل نقاطٍ مرقّمة، أو نسخ مكعّب. ويُختبَر التسمية بعرض حيواناتٍ متنوعة وطلب تسميتها ضمن حدٍّ زمني محدّد. وتُختبَر الذاكرة بطلب استعادة قائمة كلمات. ويُقيَّم مجال الانتباه والتركيز بأداء مهامَّ كالطرح المتسلسل. وتُقيَّم اللغة بتكرار الجمل والطلاقة اللفظية. وللتجريد، يُطلَب من المرضى تفسير أمثالٍ شائعة. والدرجة القصوى في MoCA 30 نقطة، وتُعتبَر درجة 26 أو أعلى طبيعيةً عموماً. غير أن التفسير قد يتباين بحسب عواملَ كالعمر ومستوى التعليم. وقد تُشير الدرجات الأقل إلى خللٍ معرفي، ويُوصى غالباً للأفراد ذوي الدرجات الأقل بتقييمٍ إضافي. ومن المهم ملاحظة أنه مع كون MoCA أداةً قيّمة لكشف الخلل المعرفي، يلزم تقييمٌ شامل من مهنيٍّ صحي للتشخيص القاطع والتدبير المناسب.`
            }
          },
          { type: 'subheading', text: { en: 'Psychosocial Evaluation', ar: 'التقييم النفسي الاجتماعي' } },
          {
            type: 'paragraph',
            html: {
              en: `Psychosocial factors such as behavioral traits, mental illness, resilience, and resourcefulness, as well as available social support, all have important implications on a patient's ability to cope with the stress of surgery, to comply with appropriate postoperative follow-up, and to effectively self-manage their postoperative care. Ultimately, mental illness and lack of ability to cope with stressors may increase the risk and magnitude of postoperative complications. Anxiety has been shown to predict short-term operative morbidity, length of stay, and patient-reported ratings of recovery, whereas depression has been correlated with patient reports of long-term pain. Attitudinal factors, particularly self-efficacy and patient-perceived control, were associated with earlier functional recovery.<sup>48</sup> Although broad consensus exists that psychosocial risk factors are relevant to operative and postoperative courses, psychosocial risk assessment is rarely objective and often is conventionally performed with a surgeon's gestalt. Often-recommended distress screening tools include the Generalized Anxiety Disorder-7 (GAD-7) scale and the Patient Health Questionnaire-9 (PHQ-9). However, these do not reflect the complex psychosocial situation of many adults.`,
              ar: `للعوامل النفسية الاجتماعية كالسمات السلوكية، والمرض النفسي، والمرونة، وسعة الحيلة، إضافةً إلى الدعم الاجتماعي المتاح، انعكاساتٌ مهمة على قدرة المريض على التأقلم مع كرب الجراحة، والالتزام بالمتابعة المناسبة بعدها، وإدارة رعايته الذاتية بعد الجراحة بفعالية. وفي النهاية، قد يزيد المرض النفسي وعدم القدرة على التأقلم مع المُجهِدات خطر المضاعفات بعد الجراحة ومقدارها. وقد ثبت أن القلق يتنبّأ بالمراضة العملياتية قصيرة الأمد، ومدة الإقامة، وتقييمات التعافي المُبلَّغ عنها من المريض، بينما ارتبط الاكتئاب بتقارير المرضى عن الألم طويل الأمد. وارتبطت العوامل الاتجاهية، خاصةً الكفاءة الذاتية والإحساس بالسيطرة لدى المريض، بتعافٍ وظيفيٍّ أبكر.<sup>48</sup> ومع وجود إجماعٍ واسع على أن عوامل الخطر النفسية الاجتماعية ذات صلةٍ بالمسار العملياتي وما بعده، نادراً ما يكون تقييم الخطر النفسي الاجتماعي موضوعياً، وغالباً ما يُجرى تقليدياً بالحدس الكلّي للجرّاح. ومن أدوات تحرّي الضيق الموصى بها غالباً مقياس اضطراب القلق المعمّم-7 (GAD-7) واستبيان صحة المريض-9 (PHQ-9). غير أنها لا تعكس الوضع النفسي الاجتماعي المعقّد لكثيرٍ من البالغين.`
            }
          }
        ]
      }
      ,
      /* ===================== GLOBAL RISK TOOLS ===================== */
      {
        id: 'global-tools',
        title: { en: 'Global Risk Assessment Tools', ar: 'أدوات تقييم الخطر العامة' },
        intro: { en: 'ASA class, Charlson index, ACS NSQIP calculator, SURPAS, and the 9-point S-MPM.', ar: 'صنف ASA، ومشعر Charlson، وحاسبة ACS NSQIP، وSURPAS، وS-MPM ذو 9 نقاط.' },
        blocks: [
          { type: 'subheading', text: { en: 'ASA Physical Status Classification System', ar: 'نظام تصنيف الحالة الفيزيائية ASA' } },
          {
            type: 'paragraph', hy: '★ تصنيف ASA — عالي العائد',
            html: {
              en: `The ASA class system is a frequently used system that provides a framework for simple categorization of a patient's physiologic status. It was first published in 1941.<sup>37</sup> Importantly, the ASA class system was neither developed nor intended to be used to predict risk with surgery or anesthesia, but rather as a way to summarize preoperative comorbidity status and extent of a patient's systemic disease. In the most familiar form, it uses five tiers of classification, ranging from ASA class I, assigned to a normal healthy patient, to ASA class V, summarizing a moribund patient who is not expected to survive without the operation. Notably, the system now includes class VI, which corresponds to a patient declared brain dead whose organs are being removed for donor purposes (Table 4.1). Unsurprisingly, studies have linked increasing ASA class with increasing rates of morbidity and mortality.<sup>49</sup> Overall, a major strength of the ASA class system is its simplicity, as it requires few variables and no complex computations. Because of this, it is frequently used internationally and across multiple medical specialties and is a ubiquitous component of clinical investigations.<sup>50</sup> However, the ASA has been criticized for its subjective nature, and several studies have demonstrated the tremendous variability and inconsistency in the classification of any one patient.<sup>51</sup> Nonetheless, ASA classification may assist in making simple informed decisions and has been correlated with some meaningful outcomes.<sup>52</sup>`,
              ar: `نظام صنف ASA نظامٌ شائع الاستخدام يوفّر إطاراً لتصنيفٍ بسيط للحالة الفيزيولوجية للمريض. وقد نُشِر أول مرة عام 1941.<sup>37</sup> والمهم أن نظام صنف ASA لم يُطوَّر ولم يُقصَد به التنبّؤ بخطر الجراحة أو التخدير، بل كطريقةٍ لتلخيص حالة الأمراض المرافقة قبل الجراحة ومدى المرض الجهازي للمريض. وفي صورته الأكثر شيوعاً، يستخدم خمس طبقاتٍ من التصنيف، من ASA صنف I المُسنَد لمريضٍ سليمٍ معافى، إلى ASA صنف V الذي يلخّص مريضاً محتضراً لا يُتوقَّع بقاؤه دون العملية. والجدير بالذكر أن النظام يتضمّن الآن الصنف VI، الذي يقابل مريضاً أُعلِن عن موته دماغياً وتُستأصَل أعضاؤه لأغراض التبرّع (الجدول 4.1). وليس مفاجئاً أن الدراسات ربطت ازدياد صنف ASA بازدياد معدّلات المراضة والوفيات.<sup>49</sup> وعموماً، من نقاط قوته الكبرى بساطته، إذ يتطلّب متغيّراتٍ قليلة ولا حساباتٍ معقّدة. ولهذا يُستخدَم كثيراً دولياً وعبر اختصاصاتٍ طبية متعددة وهو مكوّنٌ شائع في الأبحاث السريرية.<sup>50</sup> غير أن ASA انُتقِد لطبيعته الذاتية، وأظهرت عدّة دراسات التباين والتضارب الهائلَين في تصنيف أي مريضٍ بعينه.<sup>51</sup> ومع ذلك، قد يساعد تصنيف ASA في اتخاذ قراراتٍ بسيطة مستنيرة وارتبط ببعض المخرَجات ذات المعنى.<sup>52</sup>`
            }
          },
          {
            type: 'table', hy: '★ الجدول 4.1 — تصنيف ASA',
            caption: { en: 'TABLE 4.1 — ASA Physical Status Classification System', ar: 'الجدول 4.1 — نظام تصنيف الحالة الفيزيائية ASA' },
            headers: [{ en: 'Class', ar: 'الصنف' }, { en: 'Description', ar: 'الوصف' }, { en: 'Example', ar: 'مثال' }],
            rows: [
              [{ en: 'ASA I', ar: 'ASA I' }, { en: 'A normal healthy patient', ar: 'مريضٌ سليمٌ معافى' }, { en: 'Healthy, nonsmoking patient', ar: 'مريضٌ سليم غير مدخّن' }],
              [{ en: 'ASA II', ar: 'ASA II' }, { en: 'A patient with mild systemic disease', ar: 'مريضٌ بمرضٍ جهازيٍّ خفيف' }, { en: 'Current smoker; pregnant; mild obesity; well-controlled diabetes or hypertension', ar: 'مدخّن حالي؛ حامل؛ بدانة خفيفة؛ سكري أو ارتفاع ضغطٍ جيّد الضبط' }],
              [{ en: 'ASA III', ar: 'ASA III' }, { en: 'Severe systemic disease that limits activity but is not incapacitating', ar: 'مرضٌ جهازيٌّ شديد يحدّ النشاط لكنه غير مُعجِز' }, { en: 'Poorly controlled diabetes, hypertension or COPD; morbid obesity; alcohol dependence; end-stage renal disease on regular dialysis', ar: 'سكري أو ضغط أو COPD سيّئ الضبط؛ بدانة مرضية؛ إدمان كحول؛ داء كلوي نهائي على تحالٍ منتظم' }],
              [{ en: 'ASA IV', ar: 'ASA IV' }, { en: 'An incapacitating systemic disease that is a constant threat to life', ar: 'مرضٌ جهازيٌّ مُعجِز يُشكّل تهديداً دائماً للحياة' }, { en: 'Recent (<3 month) MI or CVA; severe valvular dysfunction; shock; sepsis; acute renal failure', ar: 'احتشاء قلب أو سكتة حديثة (<3 أشهر)؛ خلل صمّامي شديد؛ صدمة؛ إنتان؛ قصور كلوي حاد' }],
              [{ en: 'ASA V', ar: 'ASA V' }, { en: 'A moribund patient not expected to survive 24 hours without operating', ar: 'مريضٌ محتضر لا يُتوقَّع بقاؤه 24 ساعة دون العملية' }, { en: 'Ruptured aneurysm; massive trauma', ar: 'أمّ دمٍ متمزّقة؛ رضٌّ هائل' }],
              [{ en: 'ASA VI', ar: 'ASA VI' }, { en: 'A patient declared brain dead whose organs are being removed for donation purposes', ar: 'مريضٌ أُعلِن موته دماغياً وتُستأصَل أعضاؤه لأغراض التبرّع' }, { en: 'Organ donor patient', ar: 'مريضٌ متبرّع بالأعضاء' }],
              [{ en: 'E (suffix)', ar: 'E (لاحقة)' }, { en: 'Suffix added for patients undergoing emergency procedures', ar: 'لاحقةٌ تُضاف للمرضى الخاضعين لإجراءاتٍ طارئة' }, { en: '—', ar: '—' }]
            ]
          },
          { type: 'subheading', text: { en: 'Charlson Comorbidity Index', ar: 'مشعر Charlson للأمراض المرافقة' } },
          {
            type: 'paragraph',
            html: {
              en: `As an improvement on the subjective nature of the ASA class system, the Charlson Comorbidity Index is a weighted index initially developed to predict risk of death within 1 year of hospitalization for patients with specific comorbid conditions. Each condition is assigned a weight from 1 to 6, based on the estimated 1-year mortality hazard ratio from a Cox proportional hazards model (Table 4.2). This is a useful scoring system, including in the clinical setting and for risk adjustment for research purposes. Similar to the ASA class, it is easily administered; however, unlike the ASA class, it should yield near-identical results by scorer because of objective scoring.<sup>53</sup> It is a validated, simple, and readily applicable method of estimating the risk of death from comorbid disease and has been widely used as a predictor of long-term prognosis and survival. Although the Charlson Comorbidity Index was originally proposed in 1987 with 19 categories,<sup>54</sup> it was modified in 1992 by Deyo et al. to 17 categories.<sup>55</sup> Following these modifications, each comorbidity category has an associated weight (from 1 to 6), based on the adjusted risk of mortality or resource use, and the sum of all the weights results in a single comorbidity score for a patient. A score of zero indicates that no comorbidities were found. The higher the score, the more likely the predicted outcome will result in mortality or higher resource use.`,
              ar: `كتحسينٍ على الطبيعة الذاتية لنظام صنف ASA، مشعر Charlson للأمراض المرافقة مشعرٌ مُوزَّن وُضِع أصلاً للتنبّؤ بخطر الوفاة خلال سنةٍ من الاستشفاء للمرضى ذوي حالاتٍ مرافقة محددة. ويُسنَد لكل حالةٍ وزنٌ من 1 إلى 6، بناءً على نسبة الخطر المُقدَّرة لوفيات السنة الأولى من نموذج Cox للمخاطر المتناسبة (الجدول 4.2). وهذا نظام تسجيلٍ مفيد، بما في ذلك في البيئة السريرية ولتصحيح الخطر لأغراض البحث. وعلى غرار صنف ASA، يسهل تطبيقه؛ لكنه — بخلاف صنف ASA — ينبغي أن يُعطي نتائج شبه متطابقة بين المسجّلين بسبب التسجيل الموضوعي.<sup>53</sup> وهو طريقةٌ مُتحقَّق منها وبسيطة وسهلة التطبيق لتقدير خطر الوفاة من المرض المرافق، واستُخدِم على نطاقٍ واسع كمُنبئٍ بالإنذار والبقيا طويلة الأمد. ومع أن مشعر Charlson اقتُرِح أصلاً عام 1987 بـ19 فئة،<sup>54</sup> عُدِّل عام 1992 على يد Deyo وزملائه إلى 17 فئة.<sup>55</sup> وبعد هذه التعديلات، لكل فئة مرضٍ مرافق وزنٌ مرتبط (من 1 إلى 6)، بناءً على خطر الوفاة المُصحَّح أو استخدام الموارد، ومجموع كل الأوزان يُعطي درجة مرضٍ مرافق واحدة للمريض. ودرجة الصفر تعني عدم وجود أمراضٍ مرافقة. وكلما ارتفعت الدرجة زاد احتمال أن يفضي المُخرَج المتوقَّع إلى الوفاة أو استخدامٍ أعلى للموارد.`
            }
          },
          {
            type: 'table', hy: '★ الجدول 4.2 — مشعر Charlson (القيم المعيارية)',
            caption: { en: 'TABLE 4.2 — Charlson Comorbidity Index (standard weights; max total = 37)', ar: 'الجدول 4.2 — مشعر Charlson للأمراض المرافقة (الأوزان المعيارية؛ المجموع الأقصى = 37)' },
            headers: [{ en: 'Weight', ar: 'الوزن' }, { en: 'Conditions', ar: 'الحالات' }],
            rows: [
              [{ en: '1 point each', ar: 'نقطة لكلٍّ' }, { en: 'Myocardial infarction; congestive heart failure; peripheral vascular disease; cerebrovascular disease; dementia; chronic pulmonary disease; connective tissue disease; peptic ulcer disease; mild liver disease (without portal hypertension); diabetes (without end-organ dysfunction)', ar: 'احتشاء العضلة القلبية؛ قصور القلب الاحتقاني؛ الداء الوعائي المحيطي؛ الداء الوعائي الدماغي؛ الخرف؛ الداء الرئوي المزمن؛ داء النسيج الضامّ؛ الداء القرحي الهضمي؛ داء كبدي خفيف (دون فرط ضغط بابي)؛ السكري (دون خلل أعضاءٍ نهائي)' }],
              [{ en: '2 points each', ar: 'نقطتان لكلٍّ' }, { en: 'Hemiplegia; moderate to severe renal disease; diabetes (with end-organ dysfunction); tumor without metastases; leukemia; lymphoma', ar: 'الفالج؛ داء كلوي متوسط إلى شديد؛ السكري (مع خلل أعضاءٍ نهائي)؛ ورمٌ دون نقائل؛ ابيضاض الدم؛ اللمفوما' }],
              [{ en: '3 points', ar: '3 نقاط' }, { en: 'Moderate to severe liver disease', ar: 'داء كبدي متوسط إلى شديد' }],
              [{ en: '6 points each', ar: '6 نقاط لكلٍّ' }, { en: 'Metastatic solid tumor; acquired immunodeficiency syndrome (AIDS)', ar: 'ورمٌ صلب نقيلي؛ متلازمة العوز المناعي المكتسَب (الإيدز)' }]
            ]
          },
          {
            type: 'info-box', variant: 'warning',
            html: {
              en: `<strong>Note on Table 4.2:</strong> the source PDF's column extraction misaligned several Charlson weights (e.g., listing hemiplegia as 1 point). The values above use the standard/validated Charlson weighting to avoid propagating an extraction error.`,
              ar: `<strong>ملاحظة على الجدول 4.2:</strong> استخراج أعمدة الـPDF المصدري أساء محاذاة عدّة أوزانٍ لـ Charlson (مثلاً إدراج الفالج بنقطةٍ واحدة). والقيم أعلاه تستخدم الترجيح المعياري المُتحقَّق منه لـ Charlson تجنّباً لنقل خطأ الاستخراج.`
            }
          },
          { type: 'subheading', text: { en: 'ACS Surgical Risk Calculator', ar: 'حاسبة ACS لخطر الجراحة' } },
          {
            type: 'paragraph', hy: '★ حاسبة ACS NSQIP (21 متغيّراً) — عالي العائد',
            html: {
              en: `The ACS NSQIP collects high-quality, standardized clinical data on preoperative risk factors and postoperative complications from more than 500 hospitals in the United States.<sup>56</sup> Published in 2013, these data were used to develop an online surgical risk calculator, which has found widespread application in the clinical setting in over 1500 types of surgeries. Using data from several million surgical patients, the calculator accounts for various patient-specific factors, including age, sex, medical history, and the type of surgical procedure, to provide an individualized risk assessment for a given patient and estimates the likelihood of various common postoperative complications, such as surgical site infections, pneumonia, and other adverse events. The model requires entry of 21 patient-related variables and provides the option for the user to increase the patient's complexity. The calculator has shown excellent performance for mortality (c-statistic = 0.944, Brier score = 0.011 [where scores approaching 0 are better]) and morbidity (c-statistic = 0.816, Brier score = 0.069). Additionally, when tested against surgeons, it demonstrated considerable agreement on the case scenario scoring. The ACS NSQIP Surgical Risk Calculator is a decision support tool based on reliable multi-institutional clinical data, which can be used to estimate the risks of common operations, allowing clinicians and patients to make decisions using empirically derived, patient-specific postoperative risks.<sup>56</sup> A recent update to the algorithms include use of artificial intelligence methods applied to the ACS NSQIP dataset.<sup>57</sup> However, the ACS NSQIP Surgical Risk Calculator algorithms have not been published and are not available for research application or validation outside of the ACS.`,
              ar: `يجمع ACS NSQIP بياناتٍ سريرية عالية الجودة وموحَّدة عن عوامل الخطر قبل الجراحة والمضاعفات بعدها من أكثر من 500 مستشفى في الولايات المتحدة.<sup>56</sup> ونُشِرت عام 2013، وقد استُخدِمت هذه البيانات لتطوير حاسبة خطرٍ جراحي إلكترونية، وجدت تطبيقاً واسعاً في البيئة السريرية في أكثر من 1500 نوعٍ من الجراحات. وباستخدام بياناتٍ من عدّة ملايين من المرضى الجراحيين، تأخذ الحاسبة بالحسبان عواملَ مختلفة خاصة بالمريض، منها العمر والجنس والقصة المرضية ونوع الإجراء الجراحي، لتقديم تقييم خطرٍ فردي لمريضٍ معيّن وتقدير احتمال مضاعفاتٍ شائعة مختلفة بعد الجراحة، كانتانات موضع العمل، وذات الرئة، وأحداثٍ ضائرة أخرى. ويتطلّب النموذج إدخال 21 متغيّراً متعلّقاً بالمريض ويتيح للمستخدم خيار زيادة تعقيد المريض. وأظهرت الحاسبة أداءً ممتازاً للوفيات (c-statistic = 0.944، Brier = 0.011 [حيث الدرجات الأقرب إلى الصفر أفضل]) والمراضة (c-statistic = 0.816، Brier = 0.069). وإضافةً إلى ذلك، عند اختبارها مقابل الجرّاحين، أظهرت توافقاً كبيراً في تسجيل سيناريوهات الحالات. وحاسبة ACS NSQIP أداة دعم قرارٍ تستند إلى بياناتٍ سريرية موثوقة متعددة المؤسسات، ويمكن استخدامها لتقدير مخاطر العمليات الشائعة، بما يتيح للأطباء والمرضى اتخاذ قراراتٍ باستخدام مخاطرَ بعد الجراحة مُستمدّة تجريبياً وخاصة بالمريض.<sup>56</sup> ويتضمّن تحديثٌ حديث للخوارزميات استخدام طرق الذكاء الاصطناعي المطبَّقة على مجموعة بيانات ACS NSQIP.<sup>57</sup> غير أن خوارزميات الحاسبة لم تُنشَر وليست متاحة للتطبيق البحثي أو التحقّق خارج ACS.`
            }
          },
          { type: 'subheading', text: { en: 'Surgical Risk Preoperative Assessment System (SURPAS)', ar: 'نظام تقييم الخطر الجراحي قبل العملية (SURPAS)' } },
          {
            type: 'paragraph', hy: '★ SURPAS (9 متغيّرات ← 16 مخرَجاً) — عالي العائد',
            html: {
              en: `In an effort to improve on the clinical utility of prior calculators, the Surgical Risk Preoperative Assessment System (SURPAS) was developed as a parsimonious, patient-centered, patient-facing, clinical decision support tool.<sup>58-60</sup> The authors of SURPAS reasoned that a surgical risk assessment tool should be quick and easy to use, integrated into the electronic health record, provide reliable and meaningful risk estimates broadly encompassing many different types of surgery and surgical complications, based on readily available preoperative data, incorporated into the preoperative note, available to the public/transparent, and updated periodically.<sup>61</sup> SURPAS is an individualized, preoperative risk assessment system that uses the input of nine variables present at the time of preoperative decision-making (Current Procedural Terminology [CPT]–associated risk,<sup>62</sup> work relative value unit,<sup>27</sup> operation, patient age, functional status, ASA class, inpatient/outpatient operation, emergency operation, surgeon specialty) to accurately predict the risk of 16 postoperative complications (mortality, overall morbidity, unplanned readmission, infection, bleeding requiring transfusion, pulmonary morbidity, urinary tract infection, venous thromboembolic, cardiac morbidity, renal morbidity, stroke, nonhome discharge, need for intensive care unit admission, unplanned reoperation, outpatient to inpatient conversion, and length of stay in days) occurring within 30 days after surgery.<sup>63-68</sup> Of note, in a recent study of surgical patients treated at a multisite hospital system, high social vulnerability index was associated with multiple adverse outcomes even after risk adjustment for preoperative clinical factors.<sup>69</sup> However, the SURPAS prediction model was not significantly improved by addition of the social vulnerability index, a surrogate for social determinants of health. Thus, the SURPAS tool functions well without including an additional measure of social vulnerability.<sup>70</sup>`,
              ar: `سعياً لتحسين المنفعة السريرية للحاسبات السابقة، طُوِّر نظام تقييم الخطر الجراحي قبل العملية (SURPAS) كأداة دعم قرارٍ سريري مُقتصِدة، متمحورة حول المريض، وموجَّهة إليه.<sup>58-60</sup> ورأى مؤلّفو SURPAS أن أداة تقييم الخطر الجراحي ينبغي أن تكون سريعة وسهلة الاستخدام، مدمَجة في السجل الصحي الإلكتروني، تقدّم تقديراتٍ خطرٍ موثوقة وذات معنى تشمل أنواعاً كثيرة مختلفة من الجراحة ومضاعفاتها، مبنية على بياناتٍ قبل الجراحة متوفّرة بسهولة، مُدرَجة في ملاحظة ما قبل الجراحة، متاحة للعامّة/شفّافة، ومُحدَّثة دورياً.<sup>61</sup> وSURPAS نظام تقييم خطرٍ فردي قبل الجراحة يستخدم إدخال تسعة متغيّراتٍ متوفّرة وقت اتخاذ القرار قبل الجراحة (الخطر المرتبط بترميز الإجراء CPT،<sup>62</sup> وحدة القيمة النسبية للعمل،<sup>27</sup> العملية، عمر المريض، الحالة الوظيفية، صنف ASA، عملية داخلية/خارجية، عملية طارئة، اختصاص الجرّاح) للتنبّؤ بدقّةٍ بخطر 16 مضاعفة بعد الجراحة (الوفيات، المراضة الإجمالية، إعادة القبول غير المخطّطة، الانتان، النزف المتطلّب نقلاً، المراضة الرئوية، انتان السبيل البولي، الانصمام الخثاري الوريدي، المراضة القلبية، المراضة الكلوية، السكتة، الخروج إلى غير المنزل، الحاجة لقبول العناية المشدّدة، إعادة العمل غير المخطّطة، التحوّل من خارجي إلى داخلي، ومدة الإقامة بالأيام) خلال 30 يوماً بعد الجراحة.<sup>63-68</sup> والجدير بالذكر أنه في دراسةٍ حديثة لمرضى عُولِجوا في نظام مستشفياتٍ متعدّد المواقع، ارتبط مشعر الهشاشة الاجتماعية العالي بمخرَجاتٍ ضائرة متعددة حتى بعد تصحيح الخطر للعوامل السريرية قبل الجراحة.<sup>69</sup> غير أن نموذج SURPAS لم يتحسّن بدلالةٍ بإضافة مشعر الهشاشة الاجتماعية، وهو بديلٌ للمحدّدات الاجتماعية للصحة. وهكذا، تعمل أداة SURPAS جيداً دون تضمين مقياسٍ إضافي للهشاشة الاجتماعية.<sup>70</sup>`
            }
          },
          {
            type: 'paragraph',
            html: {
              en: `SURPAS applies to patients undergoing surgery in 10 surgical specialties: general, cardiac, gynecologic, orthopedic, otolaryngologic, plastic/reconstructive, thoracic, urology, vascular, and neurosurgery. The authors of SURPAS determined that many surgical outcomes reported by the ACS NSQIP could be cohorted based on factor analysis and that laboratory values did not substantially change risk predictions and thus could be eliminated from the possible independent risk predictors.<sup>59,60</sup> It was developed from the ACS NSQIP dataset and has been internally and externally validated in broad and specific patient populations.<sup>71-73</sup> SURPAS has been shown to be more reliable and accurate in predicting patient risk than surgeons.<sup>2</sup> When compared with the ACS NSQIP Surgical Risk Calculator, SURPAS's risk predictions have been shown to perform similarly for mortality more accurately than for overall morbidity, particularly for high-risk patients.<sup>74,75</sup> In addition to SURPAS being applicable to high-risk procedures, models have been developed to account for low-volume procedures occurring fewer than 100 times in the ACS NSQIP dataset. SURPAS has shown excellent performance for mortality (c-statistic = 0.938) and overall morbidity (c-statistic = 0.810). The multivariable logistic regression models and β-coefficients are updated yearly from the prior decade's ACS NSQIP dataset and have been published and are online, providing transparency and facilitating implementation (Table 4.3).<sup>76</sup> SURPAS has been implemented in the local electronic health record of a multihospital health system, where it autopopulates some of the predictive variables, and has been made freely available online.<sup>76,77</sup> The clinical implementation of SURPAS includes provision of a printable handout for the provider to review and share with patients and their families. This was developed through patient focus groups to show patients their predicted risk of outcomes compared with outcomes from the same operation observed in the ACS NSQIP data. Patients have reported that seeing their risk through the SURPAS application has decreased their preoperative anxiety compared with the routine preoperative risk and consent discussion, which actually increased anxiety.<sup>77-79</sup>`,
              ar: `ينطبق SURPAS على المرضى الخاضعين للجراحة في 10 اختصاصاتٍ جراحية: العامة، والقلبية، والنسائية، والعظمية، وأنف وأذن وحنجرة، والتجميلية/الترميمية، والصدرية، والمسالك البولية، والوعائية، وجراحة الأعصاب. وقرّر مؤلّفو SURPAS أن كثيراً من المخرَجات الجراحية التي يُبلِغ عنها ACS NSQIP يمكن تجميعها بناءً على التحليل العاملي وأن القيم المخبرية لم تُغيّر تنبّؤات الخطر جوهرياً ومن ثمّ يمكن حذفها من المُنبئات المستقلة المحتملة.<sup>59,60</sup> وطُوِّر من مجموعة بيانات ACS NSQIP وجرى التحقّق منه داخلياً وخارجياً في فئات مرضى عريضة ومحددة.<sup>71-73</sup> وقد تبيّن أن SURPAS أكثر موثوقية ودقّة في التنبّؤ بخطر المريض من الجرّاحين.<sup>2</sup> وعند مقارنته بحاسبة ACS NSQIP، تبيّن أن تنبّؤات SURPAS تؤدّي بشكلٍ مماثل للوفيات بدقّةٍ أعلى منها للمراضة الإجمالية، خاصةً للمرضى عالي الخطر.<sup>74,75</sup> وإضافةً إلى انطباق SURPAS على الإجراءات عالية الخطر، طُوِّرت نماذج لمراعاة الإجراءات منخفضة الحجم التي تحدث أقل من 100 مرة في مجموعة بيانات ACS NSQIP. وأظهر SURPAS أداءً ممتازاً للوفيات (c-statistic = 0.938) والمراضة الإجمالية (c-statistic = 0.810). وتُحدَّث نماذج الانحدار اللوجستي متعدّد المتغيّرات ومعاملات β سنوياً من مجموعة بيانات ACS NSQIP للعقد السابق وقد نُشِرت وهي على الإنترنت، بما يوفّر الشفافية ويُيسّر التطبيق (الجدول 4.3).<sup>76</sup> وقد طُبِّق SURPAS في السجل الصحي الإلكتروني المحلي لنظام مستشفياتٍ متعدّد، حيث يملأ تلقائياً بعض المتغيّرات التنبّؤية، وأُتيح مجاناً على الإنترنت.<sup>76,77</sup> ويتضمّن التطبيق السريري لـ SURPAS توفير نشرةٍ قابلة للطباعة ليراجعها مقدّم الرعاية ويشاركها مع المرضى وأسرهم. وطُوِّرت هذه عبر مجموعاتٍ بؤرية من المرضى لتُظهِر لهم خطرهم المتوقَّع للمخرَجات مقارنةً بمخرَجات العملية نفسها المُلاحَظة في بيانات ACS NSQIP. وأبلغ المرضى أن رؤية خطرهم عبر تطبيق SURPAS خفّضت قلقهم قبل الجراحة مقارنةً بنقاش الخطر والموافقة الروتيني قبل الجراحة الذي زاد القلق فعلياً.<sup>77-79</sup>`
            }
          },
          {
            type: 'table',
            caption: { en: 'TABLE 4.3 — SURPAS model performance (based on ACS NSQIP PUF 2011–20). Sample size ~8.2 million unless noted.', ar: 'الجدول 4.3 — أداء نموذج SURPAS (استناداً إلى ACS NSQIP PUF 2011–20). حجم العيّنة ~8.2 مليون ما لم يُذكَر خلاف ذلك.' },
            headers: [
              { en: 'Outcome', ar: 'المخرَج' },
              { en: 'Event rate (n)', ar: 'معدّل الحدث (العدد)' },
              { en: 'C-index', ar: 'مشعر C' },
              { en: 'Brier score', ar: 'درجة Brier' }
            ],
            rows: [
              [{ en: 'Mortality', ar: 'الوفيات' }, { en: '1.0% (81,324)', ar: '1.0% (81,324)' }, { en: '0.925', ar: '0.925' }, { en: '0.0087', ar: '0.0087' }],
              [{ en: 'Overall morbidity', ar: 'المراضة الإجمالية' }, { en: '11.9% (975,742)', ar: '11.9% (975,742)' }, { en: '0.820', ar: '0.820' }, { en: '0.0843', ar: '0.0843' }],
              [{ en: 'Respiratory', ar: 'تنفسية' }, { en: '2.3% (189,647)', ar: '2.3% (189,647)' }, { en: '0.891', ar: '0.891' }, { en: '0.0225', ar: '0.0225' }],
              [{ en: 'Infection', ar: 'انتان' }, { en: '4.6% (377,365)', ar: '4.6% (377,365)' }, { en: '0.798', ar: '0.798' }, { en: '0.0404', ar: '0.0404' }],
              [{ en: 'Urinary tract infection', ar: 'انتان السبيل البولي' }, { en: '1.3% (107,997)', ar: '1.3% (107,997)' }, { en: '0.765', ar: '0.765' }, { en: '0.0130', ar: '0.0130' }],
              [{ en: 'Venous thromboembolism', ar: 'انصمام خثاري وريدي' }, { en: '0.8% (67,019)', ar: '0.8% (67,019)' }, { en: '0.773', ar: '0.773' }, { en: '0.0080', ar: '0.0080' }],
              [{ en: 'Cardiac', ar: 'قلبية' }, { en: '0.6% (52,190)', ar: '0.6% (52,190)' }, { en: '0.869', ar: '0.869' }, { en: '0.0062', ar: '0.0062' }],
              [{ en: 'Renal', ar: 'كلوية' }, { en: '0.5% (41,841)', ar: '0.5% (41,841)' }, { en: '0.861', ar: '0.861' }, { en: '0.0050', ar: '0.0050' }],
              [{ en: 'Stroke', ar: 'سكتة' }, { en: '0.2% (16,082)', ar: '0.2% (16,082)' }, { en: '0.839', ar: '0.839' }, { en: '0.0019', ar: '0.0019' }],
              [{ en: 'Bleeding requiring transfusion', ar: 'نزف يتطلّب نقلاً' }, { en: '5.2% (427,153)', ar: '5.2% (427,153)' }, { en: '0.883', ar: '0.883' }, { en: '0.0409', ar: '0.0409' }],
              [{ en: 'Nonhome discharge', ar: 'خروج إلى غير المنزل' }, { en: '8.2% (668,059)', ar: '8.2% (668,059)' }, { en: '0.913', ar: '0.913' }, { en: '0.0517', ar: '0.0517' }],
              [{ en: 'Unplanned readmission', ar: 'إعادة قبول غير مخطّطة' }, { en: '4.0% (307,930)', ar: '4.0% (307,930)' }, { en: '0.725', ar: '0.725' }, { en: '0.0370', ar: '0.0370' }],
              [{ en: 'Unplanned reoperation', ar: 'إعادة عمل غير مخطّطة' }, { en: '2.8% (216,026)', ar: '2.8% (216,026)' }, { en: '0.749', ar: '0.749' }, { en: '0.0262', ar: '0.0262' }],
              [{ en: 'Outpatient→inpatient conversion', ar: 'تحوّل خارجي←داخلي' }, { en: '3.9% (126,361)', ar: '3.9% (126,361)' }, { en: '0.818', ar: '0.818' }, { en: '0.0335', ar: '0.0335' }],
              [{ en: 'Length of stay', ar: 'مدة الإقامة' }, { en: '3.9 days (4.0 SD)', ar: '3.9 يوم (انحراف 4.0)' }, { en: '0.5603', ar: '0.5603' }, { en: 'NA', ar: 'غير منطبق' }],
              [{ en: 'Need for ICU admission', ar: 'الحاجة لقبول العناية المشدّدة' }, { en: '7.4% (2,545)', ar: '7.4% (2,545)' }, { en: '0.914', ar: '0.914' }, { en: '0.0449', ar: '0.0449' }]
            ]
          },
          { type: 'subheading', text: { en: '9-Point Surgical Mortality Probability Model (S-MPM)', ar: 'نموذج احتمال الوفيات الجراحية ذو 9 نقاط (S-MPM)' } },
          {
            type: 'paragraph',
            html: {
              en: `To improve on the nonparsimonious ACS NSQIP Surgical Risk Calculator, the 9-Point Surgical Mortality Probability Model (S-MPM) was developed.<sup>80</sup> It contains, in a simplified form, the two most important risk components—patient risk (via the ASA class) and operational risk (emergency status and surgery risk class)—and was developed to be used at "point of care." To calculate the index, patients who are ASA class I, II, III, IV, or V are assigned 0, 2, 4, 5, or 6 points, respectively; intermediate- or high-risk procedures are assigned 1 or 2 points, respectively; and emergency procedures are assigned 1 point. The model has shown that patients with risk scores less than 5 have a predicted risk of mortality less than 0.50%, whereas patients with a risk score of 5 to 6 had a risk of mortality between 1.5% and 4.0%, and patients with a risk score greater than 6 have a risk of mortality more than 10%. This tool has been externally validated.<sup>81</sup> Other surgical risk calculators have been developed and published. Some of these have been developed to address specific patient populations based on disease state, patient age, and occurrence of trauma.`,
              ar: `لتحسين حاسبة ACS NSQIP غير المُقتصِدة، طُوِّر نموذج احتمال الوفيات الجراحية ذو 9 نقاط (S-MPM).<sup>80</sup> ويحتوي، بصورةٍ مبسّطة، أهمّ مكوّنَي خطرٍ — خطر المريض (عبر صنف ASA) والخطر العملياتي (الحالة الطارئة وصنف خطر الجراحة) — وطُوِّر للاستخدام عند «نقطة الرعاية». ولحساب المشعر، يُسنَد للمرضى من صنف ASA I أو II أو III أو IV أو V قيمُ 0 أو 2 أو 4 أو 5 أو 6 نقاط على التوالي؛ والإجراءات متوسطة أو عالية الخطر يُسنَد لها 1 أو 2 نقطة على التوالي؛ والإجراءات الطارئة يُسنَد لها نقطةٌ واحدة. وأظهر النموذج أن المرضى ذوي درجات الخطر الأقل من 5 لديهم خطر وفياتٍ متوقَّع أقل من 0.50%، بينما المرضى بدرجة خطرٍ 5 إلى 6 لديهم خطر وفياتٍ بين 1.5% و4.0%، والمرضى بدرجة خطرٍ أكبر من 6 لديهم خطر وفياتٍ أكثر من 10%. وقد جرى التحقّق من هذه الأداة خارجياً.<sup>81</sup> وطُوِّرت ونُشِرت حاسبات خطرٍ جراحي أخرى. وقد طُوِّر بعضها لمعالجة فئات مرضى محددة بناءً على حالة المرض، وعمر المريض، وحدوث الرضح.`
            }
          }
        ]
      }
      ,
      /* ===================== CARDIAC RISK TOOLS ===================== */
      {
        id: 'cardiac-tools',
        title: { en: 'Cardiac Risk Assessment Tools', ar: 'أدوات تقييم الخطر القلبي' },
        intro: { en: 'RCRI, Gupta MICA, and the AUB-HAS2 index.', ar: 'RCRI، وGupta MICA، ومشعر AUB-HAS2.' },
        blocks: [
          { type: 'subheading', text: { en: 'Revised Cardiac Risk Index (RCRI)', ar: 'مشعر الخطر القلبي المنقّح (RCRI)' } },
          {
            type: 'paragraph', hy: '★ RCRI — عالي العائد',
            html: {
              en: `The Revised Cardiac Risk Index (RCRI) was developed to evaluate the risk of cardiac complications in patients undergoing noncardiac surgery. The RCRI takes into account six independent clinical risk factors associated with an increased risk of cardiac events in the perioperative period, including type of surgery (intraperitoneal, intrathoracic, or suprainguinal vascular), history of ischemic heart disease, history of congestive cardiac failure, history of cerebrovascular disease, use of insulin therapy for diabetes, and preoperative serum creatinine >2 mg/dL.<sup>82</sup> It assigns points for each of the six risk factors, with higher scores indicating a greater risk of cardiac events (Table 4.4), and has been validated in multiple studies.<sup>83</sup> The European Society of Cardiology, the European Society of Anesthesiology, the American College of Cardiology, and the American Heart Association have all included use of the RCRI in their guidelines for preoperative cardiac risk assessment and management for noncardiac surgeries.`,
              ar: `طُوِّر مشعر الخطر القلبي المنقّح (RCRI) لتقييم خطر المضاعفات القلبية في المرضى الخاضعين للجراحة غير القلبية. ويأخذ RCRI بالحسبان ستة عوامل خطرٍ سريرية مستقلة مرتبطة بزيادة خطر الأحداث القلبية في الفترة حول الجراحة، تشمل: نوع الجراحة (داخل الصفاق، أو داخل الصدر، أو وعائية فوق الإربية)، وقصة الداء القلبي الإقفاري، وقصة قصور القلب الاحتقاني، وقصة الداء الوعائي الدماغي، واستخدام معالجة الأنسولين للسكري، وكرياتينين المصل قبل الجراحة >2 مغ/دل.<sup>82</sup> ويُسنِد نقاطاً لكلٍّ من عوامل الخطر الستة، مع دلالة الدرجات الأعلى على خطرٍ أكبر للأحداث القلبية (الجدول 4.4)، وقد جرى التحقّق منه في دراساتٍ متعددة.<sup>83</sup> وقد أدرجت الجمعية الأوروبية لأمراض القلب، والجمعية الأوروبية للتخدير، والكلية الأمريكية لأمراض القلب، وجمعية القلب الأمريكية، جميعها استخدام RCRI في إرشاداتها لتقييم وتدبير الخطر القلبي قبل الجراحة للجراحات غير القلبية.`
            }
          },
          {
            type: 'table', hy: '★ الجدول 4.4 — RCRI (العوامل والتصنيف)',
            caption: { en: 'TABLE 4.4 — Revised Cardiac Risk Index (RCRI): risk factors (1 point each)', ar: 'الجدول 4.4 — مشعر الخطر القلبي المنقّح (RCRI): عوامل الخطر (نقطة لكلٍّ)' },
            headers: [{ en: 'Points', ar: 'النقاط' }, { en: 'Clinical variable', ar: 'المتغيّر السريري' }],
            rows: [
              [{ en: '1', ar: '1' }, { en: 'High-risk surgery (intraperitoneal, intrathoracic, suprainguinal vascular)', ar: 'جراحة عالية الخطر (داخل الصفاق، داخل الصدر، وعائية فوق إربية)' }],
              [{ en: '1', ar: '1' }, { en: 'History of ischemic heart disease', ar: 'قصة داءٍ قلبي إقفاري' }],
              [{ en: '1', ar: '1' }, { en: 'History of congestive heart failure', ar: 'قصة قصور قلبٍ احتقاني' }],
              [{ en: '1', ar: '1' }, { en: 'History of cerebrovascular disease', ar: 'قصة داءٍ وعائي دماغي' }],
              [{ en: '1', ar: '1' }, { en: 'Insulin treatment for diabetes', ar: 'معالجة السكري بالأنسولين' }],
              [{ en: '1', ar: '1' }, { en: 'Preoperative serum creatinine >2.0 mg/dL', ar: 'كرياتينين المصل قبل الجراحة >2.0 مغ/دل' }]
            ]
          },
          {
            type: 'table',
            caption: { en: 'RCRI risk classification by total points', ar: 'تصنيف خطر RCRI بحسب مجموع النقاط' },
            headers: [{ en: 'Total points (class)', ar: 'مجموع النقاط (الصنف)' }, { en: 'Risk', ar: 'الخطر' }],
            rows: [
              [{ en: '0 (I)', ar: '0 (I)' }, { en: 'Very low: 0.4% risk of complications', ar: 'منخفض جداً: 0.4% خطر مضاعفات' }],
              [{ en: '1 (II)', ar: '1 (II)' }, { en: 'Low: 0.9% risk of complications', ar: 'منخفض: 0.9% خطر مضاعفات' }],
              [{ en: '2 (III)', ar: '2 (III)' }, { en: 'Moderate: 7.0% risk of complications', ar: 'متوسط: 7.0% خطر مضاعفات' }],
              [{ en: '≥3 (IV)', ar: '≥3 (IV)' }, { en: 'High: 11.0% risk of complications', ar: 'مرتفع: 11.0% خطر مضاعفات' }]
            ]
          },
          { type: 'subheading', text: { en: 'Gupta MICA Calculator', ar: 'حاسبة Gupta MICA' } },
          {
            type: 'paragraph',
            html: {
              en: `The Gupta Perioperative Myocardial Infarct or Cardiac Arrest (MICA) calculator, which is derived from the ACS NSQIP data, assesses the perioperative risk of intraoperative or postoperative MI and cardiac arrest after noncardiac surgeries. Similar to the RCRI, this calculator is based on the type of surgery, functional status, serum creatinine, ASA class, and increased age as variables.<sup>84</sup> The MICA calculator has been validated in several populations.<sup>84-86</sup>`,
              ar: `حاسبة Gupta لاحتشاء العضلة القلبية أو السكتة القلبية حول الجراحة (MICA)، المُشتقّة من بيانات ACS NSQIP، تقيّم خطر احتشاء العضلة القلبية والسكتة القلبية أثناء العملية أو بعدها حول الجراحات غير القلبية. وعلى غرار RCRI، تستند هذه الحاسبة إلى نوع الجراحة، والحالة الوظيفية، وكرياتينين المصل، وصنف ASA، وزيادة العمر كمتغيّرات.<sup>84</sup> وقد جرى التحقّق من حاسبة MICA في عدّة فئات سكانية.<sup>84-86</sup>`
            }
          },
          { type: 'subheading', text: { en: 'AUB-HAS2 Index', ar: 'مشعر AUB-HAS2' } },
          {
            type: 'paragraph',
            html: {
              en: `The American University of Beirut Medical Center (AUB)-HAS2 cardiovascular risk index is a simple and powerful discriminatory model used to predict cardiovascular events after noncardiac surgery. It was derived from a small prospective cohort of patients undergoing noncardiac surgery at the American University of Beirut but was validated using the ACS NSQIP database.<sup>87</sup> Similar to other calculators, the AUB-HAS2 index is based on six easily acquired predictor variables: history of heart disease, symptoms of heart disease (angina or dyspnea), age ≥75 years, anemia with hemoglobin <12 mg/dL, and undergoing either vascular or emergency surgery (Fig. 4.2).`,
              ar: `مشعر الخطر القلبي الوعائي لمركز الجامعة الأمريكية في بيروت الطبي (AUB)-HAS2 نموذجٌ تمييزي بسيط وقوي يُستخدَم للتنبّؤ بالأحداث القلبية الوعائية بعد الجراحة غير القلبية. وقد اشتُقّ من فوجٍ مستقبلي صغير من المرضى الخاضعين لجراحةٍ غير قلبية في الجامعة الأمريكية في بيروت، لكن جرى التحقّق منه باستخدام قاعدة بيانات ACS NSQIP.<sup>87</sup> وعلى غرار الحاسبات الأخرى، يستند مشعر AUB-HAS2 إلى ستة متغيّراتٍ تنبّؤية سهلة الاكتساب: قصة داءٍ قلبي، وأعراض داءٍ قلبي (ذبحة أو ضيق نفس)، وعمر ≥75 عاماً، وفقر دمٍ بخضابٍ <12 مغ/دل، والخضوع لجراحةٍ وعائية أو طارئة (الشكل 4.2).`
            }
          },
          {
            type: 'info-box', variant: 'default',
            html: {
              en: `<strong>Fig. 4.2 — AUB-HAS2 (6 predictors).</strong> <em>Heart disease:</em> history of heart disease; symptoms of heart disease. <em>Age/Anemia:</em> age >75 years; hemoglobin <12 g/dL. <em>Surgical case:</em> emergency surgery; vascular surgery.`,
              ar: `<strong>الشكل 4.2 — AUB-HAS2 (6 مُنبئات).</strong> <em>الداء القلبي:</em> قصة داءٍ قلبي؛ أعراض داءٍ قلبي. <em>العمر/فقر الدم:</em> العمر >75 عاماً؛ خضاب <12 غ/دل. <em>الحالة الجراحية:</em> جراحة طارئة؛ جراحة وعائية.`
            }
          }
        ]
      },
      /* ===================== RESPIRATORY RISK TOOLS ===================== */
      {
        id: 'respiratory-tools',
        title: { en: 'Respiratory Risk Assessment Tools', ar: 'أدوات تقييم الخطر التنفسي' },
        intro: { en: 'ARISCAT, Arozullah index, STOP-BANG, and the Gupta respiratory failure calculator.', ar: 'ARISCAT، ومشعر Arozullah، وSTOP-BANG، وحاسبة Gupta للقصور التنفّسي.' },
        blocks: [
          { type: 'subheading', text: { en: 'ARISCAT', ar: 'ARISCAT' } },
          {
            type: 'paragraph',
            html: {
              en: `The ARISCAT is a scoring system used to evaluate the risk of postoperative pulmonary complications in patients undergoing surgery, including pneumonia, atelectasis, or respiratory failure. The ARISCAT score takes into account various patient-related and surgical factors to estimate the risk of these complications, including age, preoperative oxygen saturation, type of surgery (e.g., abdominal, thoracic, head and neck), surgical approach (open vs. minimally invasive), duration of surgery, serum creatinine levels, and emergency surgery status. Patients receive varying points for each of the predictors (Table 4.5), which categorizes them into a risk class—low, intermediate, or high—corresponding to a pulmonary complication rate of 1.6%, 13.3%, and 42.1%, respectively.<sup>88</sup> The ARISCAT has been externally validated.<sup>89</sup>`,
              ar: `ARISCAT نظام تسجيلٍ يُستخدَم لتقييم خطر المضاعفات الرئوية بعد الجراحة في المرضى الخاضعين للجراحة، بما فيها ذات الرئة، أو الانخماص، أو القصور التنفّسي. وتأخذ درجة ARISCAT بالحسبان عواملَ مختلفة متعلّقة بالمريض وبالجراحة لتقدير خطر هذه المضاعفات، تشمل: العمر، وإشباع الأكسجين قبل الجراحة، ونوع الجراحة (مثلاً بطنية، صدرية، رأس وعنق)، والمقاربة الجراحية (مفتوحة مقابل طفيفة التوغّل)، ومدة الجراحة، ومستويات كرياتينين المصل، وحالة الجراحة الطارئة. ويتلقّى المرضى نقاطاً متفاوتة لكلٍّ من المُنبئات (الجدول 4.5)، التي تصنّفهم في صنف خطرٍ — منخفض، أو متوسط، أو مرتفع — يقابل معدّل مضاعفاتٍ رئوية 1.6%، و13.3%، و42.1% على التوالي.<sup>88</sup> وقد جرى التحقّق من ARISCAT خارجياً.<sup>89</sup>`
            }
          },
          {
            type: 'table', hy: '★ الجدول 4.5 — ARISCAT',
            caption: { en: 'TABLE 4.5 — ARISCAT (Assess Respiratory Risk in Surgical Patients in Catalonia)', ar: 'الجدول 4.5 — ARISCAT (تقييم الخطر التنفّسي في المرضى الجراحيين في كاتالونيا)' },
            headers: [{ en: 'Risk factor', ar: 'عامل الخطر' }, { en: 'Score', ar: 'الدرجة' }],
            rows: [
              [{ en: 'Age ≤50', ar: 'العمر ≤50' }, { en: '0', ar: '0' }],
              [{ en: 'Age 51–80', ar: 'العمر 51–80' }, { en: '3', ar: '3' }],
              [{ en: 'Age >80', ar: 'العمر >80' }, { en: '16', ar: '16' }],
              [{ en: 'Preoperative SpO₂ ≥96%', ar: 'SpO₂ قبل الجراحة ≥96%' }, { en: '0', ar: '0' }],
              [{ en: 'Preoperative SpO₂ 91%–95%', ar: 'SpO₂ قبل الجراحة 91%–95%' }, { en: '8', ar: '8' }],
              [{ en: 'Preoperative SpO₂ ≤90%', ar: 'SpO₂ قبل الجراحة ≤90%' }, { en: '24', ar: '24' }],
              [{ en: 'Respiratory infection <30 days ago', ar: 'انتان تنفّسي قبل <30 يوماً' }, { en: '17', ar: '17' }],
              [{ en: 'Preoperative anemia, Hgb ≤10 g/dL', ar: 'فقر دم قبل الجراحة، خضاب ≤10 غ/دل' }, { en: '11', ar: '11' }],
              [{ en: 'Upper abdominal incision', ar: 'شقّ بطني علوي' }, { en: '15', ar: '15' }],
              [{ en: 'Intrathoracic incision', ar: 'شقّ داخل صدري' }, { en: '24', ar: '24' }],
              [{ en: 'Duration of surgery ≤2 hours', ar: 'مدة الجراحة ≤2 ساعة' }, { en: '0', ar: '0' }],
              [{ en: 'Duration of surgery 2–3 hours', ar: 'مدة الجراحة 2–3 ساعات' }, { en: '16', ar: '16' }],
              [{ en: 'Duration of surgery >3 hours', ar: 'مدة الجراحة >3 ساعات' }, { en: '23', ar: '23' }],
              [{ en: 'Emergency classification', ar: 'تصنيف طارئ' }, { en: '8', ar: '8' }],
              [{ en: 'Low risk: <26 points', ar: 'خطر منخفض: <26 نقطة' }, { en: '1.6% pulmonary complications', ar: '1.6% مضاعفات رئوية' }],
              [{ en: 'Intermediate risk: 26–44 points', ar: 'خطر متوسط: 26–44 نقطة' }, { en: '13.3% pulmonary complications', ar: '13.3% مضاعفات رئوية' }],
              [{ en: 'High risk: >44 points', ar: 'خطر مرتفع: >44 نقطة' }, { en: '42.1% pulmonary complications', ar: '42.1% مضاعفات رئوية' }]
            ]
          },
          { type: 'subheading', text: { en: 'Arozullah Respiratory Failure Index', ar: 'مشعر Arozullah للقصور التنفّسي' } },
          {
            type: 'paragraph',
            html: {
              en: `The Arozullah Respiratory Failure Index uses a simplified logistic regression model incorporating type of surgery (abdominal aortic aneurysm repair, thoracic surgery, neurosurgery, upper abdominal surgery, peripheral vascular surgery, neck surgery, or emergency surgery), preoperative albumin level below 30 g/L, preoperative blood urea nitrogen level exceeding 30 mg/dL, patient functional status, the presence of COPD, and age. For each of the factors, patients get various points (Table 4.6) and, similarly to other risk indexes, are stratified into risk classes.`,
              ar: `يستخدم مشعر Arozullah للقصور التنفّسي نموذج انحدارٍ لوجستي مبسّط يدمج نوع الجراحة (إصلاح أمّ دم الأبهر البطني، جراحة صدرية، جراحة أعصاب، جراحة بطنية علوية، جراحة وعائية محيطية، جراحة عنق، أو جراحة طارئة)، ومستوى الألبومين قبل الجراحة أقل من 30 غ/ل، ومستوى آزوت اليوريا الدموي قبل الجراحة فوق 30 مغ/دل، والحالة الوظيفية للمريض، ووجود COPD، والعمر. ولكلٍّ من العوامل يحصل المرضى على نقاطٍ مختلفة (الجدول 4.6)، ويُصنَّفون — كما في المشعرات الأخرى — إلى أصناف خطر.`
            }
          },
          {
            type: 'table',
            caption: { en: 'TABLE 4.6 — Arozullah Respiratory Failure Index', ar: 'الجدول 4.6 — مشعر Arozullah للقصور التنفّسي' },
            headers: [{ en: 'Risk factor', ar: 'عامل الخطر' }, { en: 'Points', ar: 'النقاط' }],
            rows: [
              [{ en: 'Abdominal aortic aneurysm repair', ar: 'إصلاح أمّ دم الأبهر البطني' }, { en: '27', ar: '27' }],
              [{ en: 'Thoracic surgery', ar: 'جراحة صدرية' }, { en: '21', ar: '21' }],
              [{ en: 'Neurosurgery', ar: 'جراحة أعصاب' }, { en: '14', ar: '14' }],
              [{ en: 'Upper abdominal surgery', ar: 'جراحة بطنية علوية' }, { en: '14', ar: '14' }],
              [{ en: 'Peripheral vascular surgery', ar: 'جراحة وعائية محيطية' }, { en: '14', ar: '14' }],
              [{ en: 'Neck surgery', ar: 'جراحة عنق' }, { en: '11', ar: '11' }],
              [{ en: 'Emergency classification', ar: 'تصنيف طارئ' }, { en: '11', ar: '11' }],
              [{ en: 'Albumin <3.0 g/dL', ar: 'ألبومين <3.0 غ/دل' }, { en: '9', ar: '9' }],
              [{ en: 'BUN >30 mg/dL', ar: 'آزوت اليوريا الدموي >30 مغ/دل' }, { en: '8', ar: '8' }],
              [{ en: 'Partially or fully dependent functional status', ar: 'حالة وظيفية معتمِدة جزئياً أو كلياً' }, { en: '7', ar: '7' }],
              [{ en: 'History of COPD', ar: 'قصة COPD' }, { en: '6', ar: '6' }],
              [{ en: 'Age ≥70', ar: 'العمر ≥70' }, { en: '6', ar: '6' }],
              [{ en: 'Age 60–69', ar: 'العمر 60–69' }, { en: '4', ar: '4' }],
              [{ en: 'Class 1: ≤10 points', ar: 'الصنف 1: ≤10 نقاط' }, { en: '0.5% respiratory failure', ar: '0.5% قصور تنفّسي' }],
              [{ en: 'Class 2: 11–19 points', ar: 'الصنف 2: 11–19 نقطة' }, { en: '1.8% respiratory failure', ar: '1.8% قصور تنفّسي' }],
              [{ en: 'Class 3: 20–27 points', ar: 'الصنف 3: 20–27 نقطة' }, { en: '4.2% respiratory failure', ar: '4.2% قصور تنفّسي' }],
              [{ en: 'Class 4: 28–40 points', ar: 'الصنف 4: 28–40 نقطة' }, { en: '10.1% respiratory failure', ar: '10.1% قصور تنفّسي' }],
              [{ en: 'Class 5: >40 points', ar: 'الصنف 5: >40 نقطة' }, { en: '26.6% respiratory failure', ar: '26.6% قصور تنفّسي' }]
            ]
          },
          { type: 'subheading', text: { en: 'STOP-BANG (Obstructive Sleep Apnea)', ar: 'STOP-BANG (انقطاع النفس النومي الانسدادي)' } },
          {
            type: 'paragraph', hy: '★ STOP-BANG — عالي العائد',
            html: {
              en: `The STOP-BANG index is a screening tool used to assess the risk of obstructive sleep apnea in individuals.<sup>44</sup> The acronym STOP-BANG represents eight yes/no questions related to sleep and breathing patterns. Each letter in the acronym corresponds to a specific question (Fig. 4.3). For all eight of the questions, each "yes" is assigned 1 point, and the total score ranges from 0 to 8. A higher score indicates a higher likelihood of having obstructive sleep apnea.`,
              ar: `مشعر STOP-BANG أداة تحرٍّ تُستخدَم لتقييم خطر انقطاع النفس النومي الانسدادي لدى الأفراد.<sup>44</sup> ويمثّل الاختصار STOP-BANG ثمانية أسئلة بنعم/لا تتعلّق بأنماط النوم والتنفّس. ويقابل كل حرفٍ في الاختصار سؤالاً محدّداً (الشكل 4.3). ولكل الأسئلة الثمانية، يُسنَد لكل «نعم» نقطةٌ واحدة، ويتراوح المجموع من 0 إلى 8. والدرجة الأعلى تُشير إلى احتمالٍ أعلى للإصابة بانقطاع النفس النومي الانسدادي.`
            }
          },
          {
            type: 'info-box', variant: 'default',
            html: {
              en: `<strong>Fig. 4.3 — STOP-BANG questionnaire.</strong> <em>S</em>nore loudly? · <em>T</em>ired/fatigued during daytime? · <em>O</em>bserved to stop breathing/choke during sleep? · high blood <em>P</em>ressure? · <em>B</em>MI >35? · <em>A</em>ge >50? · <em>N</em>eck circumference >17″ (male) / 16″ (female)? · <em>G</em>ender male?`,
              ar: `<strong>الشكل 4.3 — استبيان STOP-BANG.</strong> <em>S</em> الشخير بصوتٍ عالٍ؟ · <em>T</em> التعب/الإرهاق نهاراً؟ · <em>O</em> مُلاحَظة توقّف التنفّس/الاختناق أثناء النوم؟ · <em>P</em> ارتفاع ضغط الدم؟ · <em>B</em> مشعر كتلة الجسم >35؟ · <em>A</em> العمر >50؟ · <em>N</em> محيط العنق >17 إنش (ذكر)/16 إنش (أنثى)؟ · <em>G</em> الجنس ذكر؟`
            }
          },
          { type: 'subheading', text: { en: 'Gupta Calculator for Postoperative Respiratory Failure', ar: 'حاسبة Gupta للقصور التنفّسي بعد الجراحة' } },
          {
            type: 'paragraph',
            html: {
              en: `Postoperative respiratory failure is defined as the inability to successfully transition from mechanical ventilation within 48 hours of surgery or unplanned intubation/reintubation postoperatively and is linked to significant increases in length of hospital stay, morbidity, and mortality.<sup>90</sup> The impact of postoperative respiratory failure on patient outcomes underscores its importance as a critical aspect of postoperative care, necessitating attention and proactive management. Preoperative factors linked to an increased risk of postoperative respiratory failure include the nature of the surgery, emergency status, dependent functional status, sepsis, and a higher ASA class. The Gupta score is a validated online risk calculator developed to estimate the likelihood of postoperative respiratory failure using these variables.<sup>91</sup> Additional tools for respiratory complication evaluation exist. These include the Respiratory Failure Risk Index (VASQIP),<sup>90</sup> the NSQIP pneumonia risk tool and respiratory failure risk tool, the LAS VEGAS tool,<sup>92</sup> the Surgical Lung Injury Prediction model, and the Score for Prediction of Postoperative Respiratory Complications.<sup>93</sup>`,
              ar: `يُعرَّف القصور التنفّسي بعد الجراحة بعدم القدرة على الانتقال بنجاحٍ من التهوية الآلية خلال 48 ساعة من الجراحة، أو التنبيب/إعادة التنبيب غير المخطّط بعد الجراحة، ويرتبط بزياداتٍ ذات دلالة في مدة الإقامة والمراضة والوفيات.<sup>90</sup> ويُبرز أثر القصور التنفّسي بعد الجراحة في مخرَجات المريض أهميته كجانبٍ حاسم من الرعاية بعد الجراحة، يستلزم انتباهاً وتدبيراً استباقياً. وتشمل العوامل قبل الجراحة المرتبطة بزيادة خطره: طبيعة الجراحة، والحالة الطارئة، والحالة الوظيفية المعتمِدة، والإنتان، وصنف ASA الأعلى. ودرجة Gupta حاسبة خطرٍ إلكترونية مُتحقَّق منها طُوِّرت لتقدير احتمال القصور التنفّسي بعد الجراحة باستخدام هذه المتغيّرات.<sup>91</sup> وتوجد أدواتٌ إضافية لتقييم المضاعفات التنفسية، منها: مشعر خطر القصور التنفّسي (VASQIP)،<sup>90</sup> وأداتا NSQIP لخطر ذات الرئة وخطر القصور التنفّسي، وأداة LAS VEGAS،<sup>92</sup> ونموذج التنبّؤ بالأذية الرئوية الجراحية، ودرجة التنبّؤ بالمضاعفات التنفسية بعد الجراحة.<sup>93</sup>`
            }
          }
        ]
      }
      ,
      /* ===================== FUNCTIONAL & FRAILTY TOOLS ===================== */
      {
        id: 'frailty-tools',
        title: { en: 'Functional Status and Frailty Screening Tools', ar: 'أدوات تحرّي الحالة الوظيفية والهشاشة' },
        intro: { en: 'DASI, the Risk Analysis Index (RAI), and the Fried frailty phenotype.', ar: 'DASI، ومشعر تحليل الخطر (RAI)، والنمط الظاهري للهشاشة لـ Fried.' },
        blocks: [
          { type: 'subheading', text: { en: 'Duke Activity Status Index (DASI)', ar: 'مشعر حالة النشاط في Duke (DASI)' } },
          {
            type: 'paragraph',
            html: {
              en: `The DASI is a questionnaire used to gauge a patient's functional capacity. Its primary application has been in the evaluation of patients with cardiovascular conditions, including coronary artery disease, heart failure, MI, and infarction. In clinical settings, DASI proves valuable for assessing the impact of medical interventions and cardiac rehabilitation, as well as aiding in clinical decision-making regarding the risk or benefit of surgery.<sup>7</sup> The DASI is a 12-item scale that is well correlated with peak oxygen uptake (Spearman correlation coefficient 0.80). Positive responses to the weighted questions are summed to get a total score, which ranges from 0 to 58.2. Higher scores indicate higher functional capacity.`,
              ar: `DASI استبيانٌ يُستخدَم لقياس السعة الوظيفية للمريض. وكان تطبيقه الأساسي في تقييم المرضى ذوي الحالات القلبية الوعائية، بما فيها داء الشرايين الإكليلية، وقصور القلب، واحتشاء العضلة القلبية، والاحتشاء. وفي البيئات السريرية، يثبت DASI قيمته في تقييم أثر التدخّلات الطبية والتأهيل القلبي، إضافةً إلى المعاونة في اتخاذ القرار السريري بشأن خطر الجراحة أو فائدتها.<sup>7</sup> وDASI مقياسٌ من 12 بنداً يرتبط جيداً بذروة امتصاص الأكسجين (معامل ارتباط Spearman 0.80). وتُجمَع الاستجابات الإيجابية للأسئلة المُوزَّنة للحصول على درجةٍ كلّية تتراوح من 0 إلى 58.2. والدرجات الأعلى تُشير إلى سعةٍ وظيفية أعلى.`
            }
          },
          { type: 'subheading', text: { en: 'Risk Analysis Index (RAI)', ar: 'مشعر تحليل الخطر (RAI)' } },
          {
            type: 'paragraph',
            html: {
              en: `The Risk Analysis Index (RAI) was developed to function as an effective frailty screening tool before elective surgery. The RAI, which is an adaption of the Minimum Data Set Mortality Risk Index Revised,<sup>94</sup> assesses 11 preoperative variables and calculates the risk index based on patient-provided answers to 14 questions assessing 11 variables.<sup>95</sup> The variables encompass five domains of frailty (social, function, cognitive, physical, and nutritional) and include demographic factors (age, sex), comorbidities (presence of disseminated cancer, unintentional weight loss, renal failure, congestive heart failure, poor appetite, and dyspnea at rest), cognitive decline, facility residence, and level of independence in four activities of daily living. It has been validated in large surgical registries retrospectively (RAI-A) to allow big data analyses and in prospective cohorts (RAI-C) for real-time implementation as a frailty screening tool.<sup>96</sup> It has been adopted nationally by the Veterans Health Administration (VHA) for perioperative risk assessment,<sup>97</sup> and an intervention model called the Surgical Pause and a cluster randomized trial (PAUSE trial) testing a multidisciplinary intervention are currently underway to test effectiveness and implementation of the model.`,
              ar: `طُوِّر مشعر تحليل الخطر (RAI) ليعمل كأداة تحرّي هشاشةٍ فعّالة قبل الجراحة الانتخابية. وRAI — وهو تكييفٌ لمشعر خطر وفيات مجموعة البيانات الدنيا المُنقَّح<sup>94</sup> — يقيّم 11 متغيّراً قبل الجراحة ويحسب مشعر الخطر بناءً على إجابات المريض على 14 سؤالاً تقيّم 11 متغيّراً.<sup>95</sup> وتشمل المتغيّرات خمسة مجالاتٍ للهشاشة (اجتماعي، وظيفي، معرفي، جسدي، وتغذوي)، وتتضمّن عوامل ديموغرافية (العمر، الجنس)، وأمراضاً مرافقة (وجود سرطانٍ منتشر، فقدان وزنٍ غير مقصود، قصور كلوي، قصور قلبٍ احتقاني، ضعف الشهية، وضيق نفسٍ في الراحة)، وتدهوراً معرفياً، والإقامة في منشأة، ومستوى الاستقلالية في أربعةٍ من أنشطة الحياة اليومية. وجرى التحقّق منه في سجلّاتٍ جراحية كبيرة بأثرٍ رجعي (RAI-A) لإتاحة تحليلات البيانات الضخمة، وفي أفواجٍ مستقبلية (RAI-C) للتطبيق الآني كأداة تحرّي هشاشة.<sup>96</sup> وقد تبنّته إدارة صحة المحاربين القدامى (VHA) وطنياً لتقييم الخطر حول الجراحة،<sup>97</sup> ويجري حالياً نموذج تدخّلٍ يُسمّى «الوقفة الجراحية» (Surgical Pause) وتجربةٌ معشّاة عنقودية (تجربة PAUSE) تختبر تدخّلاً متعدّد التخصصات لاختبار فعالية النموذج وتطبيقه.`
            }
          },
          { type: 'subheading', text: { en: 'Frailty Phenotype (Fried)', ar: 'النمط الظاهري للهشاشة (Fried)' } },
          {
            type: 'paragraph', hy: '★ النمط الظاهري لـ Fried (5 معايير) — عالي العائد',
            html: {
              en: `Although the concept of frailty is well established in literature, its practical translation and definition remain controversial. The frailty phenotype is based on a predefined set of five criteria exploring the presence or absence of signs or symptoms, including weight loss, exhaustion, slow gait speed, poor handgrip strength, and sedentary behavior (Fig. 4.4). The Fried frailty phenotype has been tested in surgical patients and shown to be associated with worse postoperative outcomes.<sup>98</sup> In the Cardiovascular Health Study, frailty was defined as three or more of these five criteria, prefrail state as one to two positive domains, and robust state as a score of zero. Other tools that measure slowness or low endurance as a manifestation of frailty, such as Timed Up & Go tool or grip strength, are also part of the phenotypic model.`,
              ar: `مع أن مفهوم الهشاشة راسخٌ في الأدبيات، يبقى تطبيقه العملي وتعريفه محلّ جدل. ويقوم النمط الظاهري للهشاشة على مجموعةٍ مُحدَّدة مسبقاً من خمسة معايير تستكشف وجود أو غياب علاماتٍ أو أعراض، تشمل: فقدان الوزن، والإنهاك، وبطء سرعة المشي، وضعف قوة قبضة اليد، والسلوك الخامل (الشكل 4.4). وقد اختُبِر النمط الظاهري للهشاشة لـ Fried في المرضى الجراحيين وتبيّن ارتباطه بمخرَجاتٍ أسوأ بعد الجراحة.<sup>98</sup> وفي دراسة صحة القلب والأوعية، عُرِّفت الهشاشة بثلاثةٍ أو أكثر من هذه المعايير الخمسة، وحالة ما قبل الهشاشة بمجالٍ إيجابي إلى مجالين، والحالة المتينة بدرجة صفر. وثمّة أدواتٌ أخرى تقيس البطء أو انخفاض التحمّل كمظهرٍ للهشاشة، كأداة «انهض وامشِ الموقوتة» (Timed Up & Go) أو قوة القبضة، وهي أيضاً جزءٌ من النموذج النمطي الظاهري.`
            }
          },
          {
            type: 'info-box', variant: 'default',
            html: {
              en: `<strong>Fig. 4.4 — Fried frailty phenotype (5 criteria):</strong> weight loss · exhaustion · slow gait speed · weak grip strength · low energy expenditure (sedentary behavior). ≥3 = frail; 1–2 = prefrail; 0 = robust.`,
              ar: `<strong>الشكل 4.4 — النمط الظاهري للهشاشة لـ Fried (5 معايير):</strong> فقدان الوزن · الإنهاك · بطء سرعة المشي · ضعف قبضة اليد · انخفاض إنفاق الطاقة (السلوك الخامل). ≥3 = هشّ؛ 1–2 = ما قبل الهشاشة؛ 0 = متين.`
            }
          }
        ]
      },
      /* ===================== AI & NEW HORIZONS ===================== */
      {
        id: 'horizons',
        title: { en: 'New Horizons of Risk Assessment — Artificial Intelligence', ar: 'آفاق جديدة لتقييم الخطر — الذكاء الاصطناعي' },
        intro: { en: 'Machine learning models that capture nonlinear interactions using EHR data.', ar: 'نماذج تعلّم الآلة التي تلتقط التفاعلات غير الخطية باستخدام بيانات السجل الإلكتروني.' },
        blocks: [
          {
            type: 'paragraph',
            html: {
              en: `Although the previous prediction models have been shown to provide accurate and usable risk estimates, these models were generally built under the presumption of linear and additive relationships between the preoperative variables. This notably does not take into account the interactions between variables, including synergistic or antagonistic effects. Because humans are complex beings, it is important to understand the global picture, rather than individual components. It has been suggested that application of machine learning and artificial intelligence technologies may be better suited to interpret the complex interactions between individual risk factors rather than linear regression models.`,
              ar: `مع أن نماذج التنبّؤ السابقة تبيّن أنها توفّر تقديرات خطرٍ دقيقة وقابلة للاستخدام، فإن هذه النماذج بُنِيت عموماً على افتراض علاقاتٍ خطية تجميعية بين المتغيّرات قبل الجراحة. وهذا لا يراعي على نحوٍ ملحوظ التفاعلات بين المتغيّرات، بما فيها الآثار التآزرية أو التضادّية. ولأن البشر كائناتٌ معقّدة، من المهم فهم الصورة الإجمالية لا المكوّنات المنفردة. وقد اقتُرِح أن تطبيق تقنيات تعلّم الآلة والذكاء الاصطناعي قد يكون أنسب لتفسير التفاعلات المعقّدة بين عوامل الخطر الفردية من نماذج الانحدار الخطي.`
            }
          },
          {
            type: 'paragraph', hy: '★ تعلّم الآلة من السجل الإلكتروني (Pythia) — عالي العائد',
            html: {
              en: `Current models often rely on established datasets such as the ACS NSQIP. However, these are limited by the availability of variables that traditionally were manually extracted. Harnessing the power of the totality of information contained in the electronic health record allows for the integration of all available clinical and surgical data and allots a massive amount of data for machine learning algorithms to learn from and be tested on. Initial studies demonstrate that machine learning models using datasets derived from an institutional electronic health record can predict morbidity, mortality, and outcomes data such as length of stay more accurately than prediction models built from manually collected data.<sup>99</sup> However, the current structure of the electronic health record does not facilitate rapid transmission of data to machine learning models and applications. To address this, researchers at Duke developed a machine learning model, called Pythia, that uses a direct pipeline to the electronic health record to predict risk of postoperative complications and to classify patients according to this risk with high sensitivity and specificity.<sup>100</sup>`,
              ar: `كثيراً ما تعتمد النماذج الحالية على مجموعات بياناتٍ راسخة كـ ACS NSQIP. غير أن هذه محدودةٌ بتوفّر المتغيّرات التي كانت تُستخرَج يدوياً تقليدياً. وتسخير قوة مجمل المعلومات الواردة في السجل الصحي الإلكتروني يتيح دمج جميع البيانات السريرية والجراحية المتاحة ويوفّر كمّاً هائلاً من البيانات لخوارزميات تعلّم الآلة لتتعلّم منها وتُختبَر عليها. وتُظهِر الدراسات الأولية أن نماذج تعلّم الآلة باستخدام مجموعات بياناتٍ مُستمدّة من سجلٍّ صحي إلكتروني مؤسسي يمكنها التنبّؤ بالمراضة والوفيات وبيانات المخرَجات كمدة الإقامة بدقّةٍ أعلى من نماذج التنبّؤ المبنية من بياناتٍ مجموعة يدوياً.<sup>99</sup> غير أن البنية الحالية للسجل الصحي الإلكتروني لا تُيسّر النقل السريع للبيانات إلى نماذج وتطبيقات تعلّم الآلة. ولمعالجة ذلك، طوّر باحثون في Duke نموذج تعلّم آلةٍ يُسمّى Pythia، يستخدم خطّ أنابيب مباشراً إلى السجل الصحي الإلكتروني للتنبّؤ بخطر المضاعفات بعد الجراحة وتصنيف المرضى بحسب هذا الخطر بحساسيةٍ ونوعيةٍ عاليتين.<sup>100</sup>`
            }
          },
          {
            type: 'paragraph',
            html: {
              en: `Limitations to the Pythia model are that it evaluates only invasive surgical procedures, does not account for patients with missing data, and necessitates variables that occur during surgery to make a final prediction, meaning it is not able to be used before surgery. In response, a group at the University of Pittsburgh Medical Center (UPMC) developed a gradient-boosted decision tree machine learning method for preoperative surgical risk prediction using only preoperative variables, and this tool is also able to oversee imputed values. The resultant tool is able to accurately identify patients who were at high risk of adverse outcomes using only preoperative variables within the electronic health record. When compared with the ACS NSQIP Surgical Risk Calculator, the model performed better, suggesting that using it may allow for individualized perioperative care and ultimately may be associated with improved outcomes.<sup>101</sup> This tool has successfully been implemented by the anesthesiology department at the UPMC. One of the advantages of the UPMC machine learning model is automated extraction of data from the electronic health record and the ability to find patterns in missing data to make a prediction. This makes the UPMC tool, and those with similar methodology, flexible and generalizable.`,
              ar: `من قيود نموذج Pythia أنه يقيّم الإجراءات الجراحية الباضعة فقط، ولا يراعي المرضى ذوي البيانات المفقودة، ويستلزم متغيّراتٍ تحدث أثناء الجراحة لإجراء تنبّؤٍ نهائي، أي أنه لا يمكن استخدامه قبل الجراحة. واستجابةً لذلك، طوّرت مجموعةٌ في مركز جامعة بيتسبرغ الطبي (UPMC) طريقة تعلّم آلةٍ بأشجار قرارٍ مُعزَّزة بالتدرّج (gradient-boosted decision tree) للتنبّؤ بالخطر الجراحي قبل العملية باستخدام متغيّراتٍ قبل الجراحة فقط، وهذه الأداة قادرة أيضاً على التعامل مع القيم المُسنَدة (imputed). والأداة الناتجة قادرة على التحديد الدقيق للمرضى عالي الخطر للمخرَجات الضائرة باستخدام متغيّراتٍ قبل الجراحة فقط ضمن السجل الإلكتروني. وعند مقارنتها بحاسبة ACS NSQIP، أدّى النموذج أداءً أفضل، مما يُوحي بأن استخدامه قد يتيح رعايةً فردية حول الجراحة وقد يرتبط في النهاية بتحسّن المخرَجات.<sup>101</sup> وقد طُبِّقت هذه الأداة بنجاحٍ من قِبل قسم التخدير في UPMC. ومن مزايا نموذج UPMC الاستخراج الآلي للبيانات من السجل الإلكتروني والقدرة على إيجاد أنماطٍ في البيانات المفقودة لإجراء تنبّؤ. وهذا يجعل أداة UPMC، ومثيلاتها بمنهجيةٍ مشابهة، مرنةً وقابلة للتعميم.`
            }
          },
          {
            type: 'paragraph',
            html: {
              en: `MySurgeryRisk was developed at the University of Florida with the goal of being universally applicable for any type of surgery, while using all available data within any electronic health record platform and by having the capacity for automation and implementation in a real-time clinical workflow. This group has developed an automated risk prediction system based on data routinely available before surgery, is universally applicable to any surgical context, and has the ability to handle any data type in an electronic health record. Additionally, as it is designed to produce a precise probability of risk, the thresholds for the high-risk group can be set at different operating points so that sensitivity and specificity can be tuned to match the requirements for specific clinical settings, such as high sensitivity for a screening setting.<sup>102</sup>`,
              ar: `طُوِّر MySurgeryRisk في جامعة فلوريدا بهدف أن يكون قابلاً للتطبيق عالمياً لأي نوعٍ من الجراحة، مع استخدام جميع البيانات المتاحة ضمن أي منصّة سجلٍّ صحي إلكتروني، وبامتلاك القدرة على الأتمتة والتطبيق في سير عملٍ سريري آني. وقد طوّرت هذه المجموعة نظام تنبّؤٍ آلي بالخطر يستند إلى بياناتٍ متوفّرة روتينياً قبل الجراحة، وقابل للتطبيق عالمياً على أي سياقٍ جراحي، وله القدرة على التعامل مع أي نوع بياناتٍ في السجل الإلكتروني. وإضافةً إلى ذلك، ولأنه مُصمَّم لإنتاج احتمال خطرٍ دقيق، يمكن ضبط عتبات مجموعة الخطر العالي عند نقاط تشغيلٍ مختلفة بحيث يمكن معايرة الحساسية والنوعية لتطابق متطلّبات بيئاتٍ سريرية محددة، كحساسيةٍ عالية لبيئة التحرّي.<sup>102</sup>`
            }
          },
          {
            type: 'paragraph',
            html: {
              en: `The ACS NSQIP Surgical Risk Calculator was updated in 2023 to use artificial intelligence–based algorithms. These have not yet been published or made available to the public. However, they require analysis of large volumes of data with each use of the risk assessment tool. This limits their portability. Another approach has been to develop logistic regression equations using machine learning applied to large electronic health record–based datasets, allowing them to be portable<sup>103,104</sup> for implementation in different health systems. The ASPIN [Automated Surveillance of Postoperative Infections] project to develop automated preoperative and postoperative assessment of surgical patient complications uses such an approach to predict individual patient probabilities of surgical complications, but it is not able to provide deterministic predictions or outcomes.<sup>105</sup> Research is ongoing regarding the use of natural language processing to add data from clinic and inpatient notes to risk prediction algorithms. A summary of surgical risk assessment tools is shown in Table 4.7.`,
              ar: `حُدِّثت حاسبة ACS NSQIP عام 2023 لتستخدم خوارزمياتٍ قائمة على الذكاء الاصطناعي. ولم تُنشَر هذه بعد أو تُتَح للعامّة. غير أنها تتطلّب تحليل كمّياتٍ كبيرة من البيانات مع كل استخدامٍ لأداة تقييم الخطر، مما يحدّ من قابليتها للنقل. ومقاربةٌ أخرى كانت تطوير معادلات انحدارٍ لوجستي باستخدام تعلّم الآلة المطبَّق على مجموعات بياناتٍ كبيرة قائمة على السجل الإلكتروني، بما يتيح قابليتها للنقل<sup>103,104</sup> للتطبيق في أنظمةٍ صحية مختلفة. ويستخدم مشروع ASPIN [المراقبة الآلية للانتانات بعد الجراحة] لتطوير تقييمٍ آلي قبل الجراحة وبعدها لمضاعفات المريض الجراحي مثل هذه المقاربة للتنبّؤ باحتمالات مضاعفات الجراحة الفردية للمريض، لكنه غير قادرٍ على تقديم تنبّؤاتٍ أو مخرَجاتٍ حتمية.<sup>105</sup> والبحث جارٍ بشأن استخدام معالجة اللغة الطبيعية لإضافة بياناتٍ من ملاحظات العيادة والمرضى الداخليين إلى خوارزميات التنبّؤ بالخطر. ويُعرَض ملخّصٌ لأدوات تقييم الخطر الجراحي في الجدول 4.7.`
            }
          },
          {
            type: 'table',
            caption: { en: 'TABLE 4.7 — Summary of surgical risk assessment tools', ar: 'الجدول 4.7 — ملخّص أدوات تقييم الخطر الجراحي' },
            headers: [
              { en: 'Tool (origin, year)', ar: 'الأداة (المنشأ، السنة)' },
              { en: 'Source · Predictors → Outcomes', ar: 'المصدر · المُنبئات ← المخرَجات' },
              { en: 'Model type', ar: 'نوع النموذج' },
              { en: 'Performance · Validation', ar: 'الأداء · التحقّق' }
            ],
            rows: [
              [
                { en: 'ACS Surgical Risk Calculator (ACS, 2013)', ar: 'حاسبة ACS لخطر الجراحة (ACS، 2013)' },
                { en: 'ACS NSQIP · 21 → 8', ar: 'ACS NSQIP · 21 ← 8' },
                { en: 'Logistic regression; revised to machine learning', ar: 'انحدار لوجستي؛ نُقِّح إلى تعلّم آلة' },
                { en: 'Mortality c = 0.944 (Brier 0.011); Morbidity c = 0.816 (Brier 0.069) · Internal & external', ar: 'الوفيات c = 0.944 (Brier 0.011)؛ المراضة c = 0.816 (Brier 0.069) · داخلي وخارجي' }
              ],
              [
                { en: 'SURPAS (University of Colorado, 2016)', ar: 'SURPAS (جامعة كولورادو، 2016)' },
                { en: 'ACS NSQIP · 8 → 16', ar: 'ACS NSQIP · 8 ← 16' },
                { en: 'Multivariable logistic regression', ar: 'انحدار لوجستي متعدّد المتغيّرات' },
                { en: 'Mortality c = 0.928 (Brier 0.0115); Morbidity c = 0.800 (Brier 0.0918) · Internal & external', ar: 'الوفيات c = 0.928 (Brier 0.0115)؛ المراضة c = 0.800 (Brier 0.0918) · داخلي وخارجي' }
              ],
              [
                { en: '9-Point Surgical Mortality Probability Model (multi-institutional, 2012)', ar: 'نموذج احتمال الوفيات الجراحية ذو 9 نقاط (متعدّد المؤسسات، 2012)' },
                { en: 'ACS NSQIP · 3 → 1', ar: 'ACS NSQIP · 3 ← 1' },
                { en: 'Multivariable logistic regression', ar: 'انحدار لوجستي متعدّد المتغيّرات' },
                { en: 'Mortality c = 0.900 · Internal & external', ar: 'الوفيات c = 0.900 · داخلي وخارجي' }
              ],
              [
                { en: 'Pythia (Duke University, 2018)', ar: 'Pythia (جامعة Duke، 2018)' },
                { en: 'EHR data · 194 → 14', ar: 'بيانات السجل الإلكتروني · 194 ← 14' },
                { en: 'Machine learning', ar: 'تعلّم آلة' },
                { en: 'Mortality AUC 0.916 (0.88–0.95); Morbidity AUC 0.836 (0.83–0.85) · Cross-validation', ar: 'الوفيات AUC 0.916 (0.88–0.95)؛ المراضة AUC 0.836 (0.83–0.85) · تحقّق متقاطع' }
              ],
              [
                { en: 'MySurgeryRisk (University of Florida, 2019)', ar: 'MySurgeryRisk (جامعة فلوريدا، 2019)' },
                { en: 'EHR data · 285 → 8', ar: 'بيانات السجل الإلكتروني · 285 ← 8' },
                { en: 'Machine learning', ar: 'تعلّم آلة' },
                { en: 'Mortality AUC 0.83 (0.81–0.85) · Cross-validation', ar: 'الوفيات AUC 0.83 (0.81–0.85) · تحقّق متقاطع' }
              ]
            ]
          }
        ]
      }
    ],

    quizMeta: {
      title: 'بنك الأسئلة — تقييم المخاطر قبل الجراحة',
      intro: 'أسئلة مستخرجة من فقرات الفصل المهمة (عوامل الخطر، التقييم، الأدوات: ASA/Charlson/SURPAS/RCRI/ARISCAT/STOP-BANG، الهشاشة، الذكاء الاصطناعي). بدّل اللغة من الأعلى.'
    },

    quiz: [
      {
        type: 'اختيار من متعدد', category: 'عوامل الخطر',
        q: B('Poor functional capacity (a marker of higher surgical risk) is defined as the inability to do what?', 'تُعرَّف السعة الوظيفية الضعيفة (واسم لخطرٍ جراحي أعلى) بعدم القدرة على ماذا؟'),
        options: [
          B('Walk >4 blocks or climb >2 flights of stairs', 'المشي أكثر من 4 بلوكات أو صعود أكثر من طابقَين'),
          B('Walk >10 blocks', 'المشي أكثر من 10 بلوكات'),
          B('Run 1 mile', 'الركض ميلاً واحداً'),
          B('Stand for 1 hour', 'الوقوف ساعةً واحدة')
        ],
        correct: 0,
        exp: B('Inability to walk >4 blocks or climb >2 flights of stairs (i.e., <4 METs) doubles major postoperative complications. 1 MET ≈ 3.5 mL O₂/kg/min.', 'عدم القدرة على المشي أكثر من 4 بلوكات أو صعود أكثر من طابقَين (أي <4 METs) يُضاعِف المضاعفات الكبرى. و1 MET ≈ 3.5 مل O₂/كغ/د.')
      },
      {
        type: 'اختيار من متعدد', category: 'عوامل الخطر',
        q: B('Which serum albumin level suggests malnutrition in a noncritically ill, well-hydrated patient?', 'أي مستوى ألبومين مصلٍ يُشير إلى سوء التغذية في مريضٍ غير حرج وجيّد الإماهة؟'),
        options: [B('>4.5 g/dL', '>4.5 غ/دل'), B('>3.5 g/dL', '>3.5 غ/دل'), B('<3.5 g/dL', '<3.5 غ/دل'), B('<5.0 g/dL', '<5.0 غ/دل')],
        correct: 2,
        exp: B('Serum albumin <3.5 g/dL suggests malnutrition (>3.5 suggests adequate protein stores). Anemia = Hgb <13 (M) / <12 (F) g/dL.', 'ألبومين المصل <3.5 غ/دل يُشير إلى سوء التغذية (و>3.5 يُشير إلى مخزون بروتينٍ كافٍ). وفقر الدم = خضاب <13 (ذكور)/<12 (إناث) غ/دل.')
      },
      {
        type: 'صح/خطأ', category: 'عوامل الخطر',
        q: B('Age should be used as the sole criterion to withhold a surgical procedure in older patients.', 'ينبغي استخدام العمر معياراً وحيداً لمنع إجراءٍ جراحي في المرضى الأكبر سناً.'),
        options: [B('True', 'صح'), B('False', 'خطأ')],
        correct: 1,
        exp: B('False. After adjusting for comorbidities, the independent impact of age is modest; age should NOT be the sole criterion to withhold surgery or guide testing.', 'خطأ. بعد التصحيح للأمراض المرافقة، يكون الأثر المستقل للعمر متواضعاً؛ ولا ينبغي أن يكون العمر المعيار الوحيد لمنع الجراحة أو توجيه الفحص.')
      },
      {
        type: 'اختيار من متعدد', category: 'الأدوات العامة',
        q: B('Which best contrasts the ASA classification with the Charlson Comorbidity Index?', 'أيٌّ يقابل أفضل بين تصنيف ASA ومشعر Charlson للأمراض المرافقة؟'),
        options: [
          B('ASA is objective; Charlson is subjective', 'ASA موضوعي؛ وCharlson ذاتي'),
          B('ASA is subjective (variable between raters); Charlson is objective (weighted, reproducible)', 'ASA ذاتي (متباين بين المقيّمين)؛ وCharlson موضوعي (مُوزَّن، قابل للتكرار)'),
          B('Both predict risk identically', 'كلاهما يتنبّأ بالخطر بشكلٍ متطابق'),
          B('Charlson has 6 tiers I–VI', 'لـ Charlson 6 طبقات I–VI')
        ],
        correct: 1,
        exp: B('ASA (I–VI) is simple but subjective with rater variability; it was NOT designed to predict risk. Charlson is objective with weights 1–6 per condition, originally to predict 1-year mortality.', 'ASA (I–VI) بسيط لكنه ذاتي مع تباينٍ بين المقيّمين؛ ولم يُصمَّم للتنبّؤ بالخطر. وCharlson موضوعي بأوزان 1–6 لكل حالة، وُضِع أصلاً للتنبّؤ بوفيات السنة الأولى.')
      },
      {
        type: 'اختيار من متعدد', category: 'الأدوات العامة',
        q: B('How many input variables does SURPAS use, and how many outcomes does it predict?', 'كم متغيّر إدخالٍ تستخدم SURPAS، وكم مخرَجاً تتنبّأ به؟'),
        options: [
          B('21 variables → 8 outcomes', '21 متغيّراً ← 8 مخرَجات'),
          B('9 variables → 16 outcomes', '9 متغيّرات ← 16 مخرَجاً'),
          B('6 variables → 1 outcome', '6 متغيّرات ← مخرَج واحد'),
          B('3 variables → 1 outcome', '3 متغيّرات ← مخرَج واحد')
        ],
        correct: 1,
        exp: B('SURPAS uses 9 preoperative variables to predict 16 outcomes within 30 days; it is parsimonious, transparent, and EHR-integrated. (ACS NSQIP calculator uses 21 variables → 8 outcomes; 9-point S-MPM uses ASA + emergency + surgery risk.)', 'تستخدم SURPAS 9 متغيّرات قبل الجراحة للتنبّؤ بـ16 مخرَجاً خلال 30 يوماً؛ وهي مُقتصِدة وشفّافة ومدمَجة في السجل الإلكتروني. (حاسبة ACS NSQIP تستخدم 21 متغيّراً ← 8 مخرَجات؛ وS-MPM ذو 9 نقاط يستخدم ASA + الطارئ + صنف خطر الجراحة.)')
      },
      {
        type: 'اختيار من متعدد', category: 'الأدوات القلبية',
        q: B('The Revised Cardiac Risk Index (RCRI) includes how many independent clinical risk factors?', 'مشعر الخطر القلبي المنقّح (RCRI) يتضمّن كم عامل خطرٍ سريري مستقل؟'),
        options: [B('Four', 'أربعة'), B('Six', 'ستة'), B('Eight', 'ثمانية'), B('Ten', 'عشرة')],
        correct: 1,
        exp: B('Six: high-risk surgery; ischemic heart disease; congestive heart failure; cerebrovascular disease; insulin-treated diabetes; preoperative creatinine >2.0 mg/dL. More factors → higher cardiac risk.', 'ستة: جراحة عالية الخطر؛ داء قلبي إقفاري؛ قصور قلب احتقاني؛ داء وعائي دماغي؛ سكري مُعالَج بالأنسولين؛ كرياتينين قبل الجراحة >2.0 مغ/دل. وكلما زادت العوامل ارتفع الخطر القلبي.')
      },
      {
        type: 'اختيار من متعدد', category: 'الأدوات التنفسية',
        q: B('STOP-BANG is a screening tool for what?', 'STOP-BANG أداة تحرٍّ لماذا؟'),
        options: [
          B('Cardiac risk', 'الخطر القلبي'),
          B('Obstructive sleep apnea (OSA)', 'انقطاع النفس النومي الانسدادي (OSA)'),
          B('Frailty', 'الهشاشة'),
          B('Malnutrition', 'سوء التغذية')
        ],
        correct: 1,
        exp: B('STOP-BANG screens for obstructive sleep apnea: Snoring, Tiredness, Observed apnea, Pressure (HTN), BMI >35, Age >50, Neck circumference, Gender (male). Score 0–8; higher = higher OSA risk.', 'يتحرّى STOP-BANG انقطاع النفس النومي الانسدادي: الشخير، التعب، انقطاع نفسٍ مُلاحَظ، ارتفاع الضغط، BMI >35، العمر >50، محيط العنق، الجنس (ذكر). الدرجة 0–8؛ وكلما ارتفعت زاد خطر OSA.')
      },
      {
        type: 'اختيار من متعدد', category: 'التقييم',
        q: B('Per ASA guidance, routine preoperative laboratory testing is recommended against for which patients?', 'بحسب توجيه ASA، يُوصى بعدم إجراء الفحوص المخبرية الروتينية قبل الجراحة لأي مرضى؟'),
        options: [
          B('All patients', 'جميع المرضى'),
          B('ASA class I and II patients undergoing low-risk procedures', 'مرضى ASA صنف I وII الخاضعون لإجراءاتٍ منخفضة الخطر'),
          B('Only ASA class V', 'فقط ASA صنف V'),
          B('Emergency patients only', 'مرضى الطوارئ فقط')
        ],
        correct: 1,
        exp: B('In 2012 the ASA recommended against routine preoperative labs for ASA I/II patients undergoing low-risk procedures — abnormalities rarely alter management (one study: only 0.22% relevant abnormalities).', 'في 2012 أوصى ASA بعدم إجراء فحوصٍ روتينية لمرضى ASA I/II الخاضعين لإجراءاتٍ منخفضة الخطر — فالشذوذات نادراً ما تغيّر التدبير (دراسة: 0.22% فقط شذوذات ذات صلة).')
      },
      {
        type: 'صح/خطأ', category: 'الهشاشة',
        q: B('The Fried frailty phenotype is based on five criteria: weight loss, exhaustion, slow gait speed, weak grip strength, and low energy expenditure (sedentary behavior).', 'النمط الظاهري للهشاشة لـ Fried يقوم على خمسة معايير: فقدان الوزن، الإنهاك، بطء سرعة المشي، ضعف قبضة اليد، وانخفاض إنفاق الطاقة (السلوك الخامل).'),
        options: [B('True', 'صح'), B('False', 'خطأ')],
        correct: 0,
        exp: B('True. ≥3 of 5 = frail; 1–2 = prefrail; 0 = robust (Cardiovascular Health Study). The other broad model is the deficit accumulation model (Rockwood).', 'صح. ≥3 من 5 = هشّ؛ 1–2 = ما قبل الهشاشة؛ 0 = متين (دراسة صحة القلب والأوعية). والنموذج العريض الآخر هو نموذج تراكم العجز (Rockwood).')
      },
      {
        type: 'اختيار من متعدد', category: 'الذكاء الاصطناعي',
        q: B('A key argument for machine-learning risk models over traditional regression is that they:', 'حجّةٌ رئيسية لنماذج الخطر بتعلّم الآلة على الانحدار التقليدي هي أنها:'),
        options: [
          B('Require fewer data', 'تتطلّب بياناتٍ أقل'),
          B('Better capture nonlinear interactions between variables', 'تلتقط بشكلٍ أفضل التفاعلات غير الخطية بين المتغيّرات'),
          B('Never need validation', 'لا تحتاج تحقّقاً أبداً'),
          B('Only use age and sex', 'تستخدم العمر والجنس فقط')
        ],
        correct: 1,
        exp: B('Traditional models assume linear, additive relationships and miss synergistic/antagonistic interactions; ML (e.g., Pythia, MySurgeryRisk) can model complex interactions using rich EHR data.', 'النماذج التقليدية تفترض علاقاتٍ خطية تجميعية وتُغفِل التفاعلات التآزرية/التضادّية؛ وتعلّم الآلة (مثل Pythia وMySurgeryRisk) يمكنه نمذجة التفاعلات المعقّدة باستخدام بيانات السجل الإلكتروني الغنية.')
      }
    ]
  };
})();
