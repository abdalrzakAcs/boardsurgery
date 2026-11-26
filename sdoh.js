/* ============================================================
   فصل 5 — المحدّدات الاجتماعية للصحة وأثرها في المخرَجات الجراحية
   Social Determinants of Health and Their Impact on Surgical Outcomes
   المصدر: Sabiston Textbook of Surgery, 22nd ed., Chapter 5
   تفريغ حرفي + ترجمة عربية كاملة (بلا حذف) — الاستشهادات مُبقاة كـ <sup>
   ============================================================ */
(function () {
  function B(en, ar) {
    return '<span class="i18n-en">' + en + '</span><span class="i18n-ar">' + ar + '</span>';
  }

  window.LECTURE_DATA = {
    meta: {
      pageTitle: 'المحدّدات الاجتماعية للصحة — البورد الجراحي',
      title: 'المحدّدات الاجتماعية للصحة وأثرها في المخرَجات',
      brand: 'M Y · E X A M S',
      subtitle: 'Social Determinants of Health (SDOH) · Sabiston فصل 5',
      metaItems: [
        { icon: '📖', text: 'فصل 5' },
        { icon: '🏘️', text: 'العدالة الصحية' },
        { icon: '🌐', text: 'إنكليزي ↔ عربي' }
      ],
      footer: {
        brand: 'M Y · E X A M S',
        line1: 'منصة تحضير البورد الجراحي',
        line2: 'المصدر: Sabiston Textbook of Surgery, 22nd ed., Ch. 5 — مادة مُعاد صياغتها ثنائية اللغة للأغراض التعليمية'
      }
    },

    tabs: [
      { id: 'intro', icon: '🎯', label: { en: 'Introduction', ar: 'مقدمة' } },
      { id: 'access', icon: '🚪', label: { en: 'Access, Screening & Literacy', ar: 'الوصول والتحرّي والإلمام' } },
      { id: 'behaviors', icon: '🚬', label: { en: 'Behaviors & Injury Prevention', ar: 'السلوكيات والوقاية من الإصابة' } },
      { id: 'socioeconomic', icon: '💰', label: { en: 'Socioeconomic · Racism', ar: 'الاقتصاد الاجتماعي والعنصرية' } },
      { id: 'interventions', icon: '🤝', label: { en: 'Interventions for Equity', ar: 'تدخّلات العدالة' } },
      { id: 'conclusion', icon: '🧾', label: { en: 'Conclusion', ar: 'الخلاصة' } },
      { id: 'quiz', icon: '📝', label: { en: 'Question Bank', ar: 'بنك الأسئلة' } }
    ],

    keypoints: {
      center: { en: 'Social Determinants of Health (SDOH)', ar: 'المحدّدات الاجتماعية للصحة (SDOH)' },
      branches: [
        {
          icon: '📖', title: { en: 'Definition (WHO)', ar: 'التعريف (WHO)' },
          items: [
            { en: 'Conditions in which people are born, grow, work, live, and age', ar: 'الظروف التي يولَد فيها الناس وينمون ويعملون ويعيشون ويشيخون' },
            { en: 'Domains: economic stability, employment, physical environment, education, healthcare access/quality', ar: 'المجالات: الاستقرار الاقتصادي، التوظيف، البيئة الفيزيائية، التعليم، الوصول للرعاية وجودتها' }
          ]
        },
        {
          icon: '🚪', title: { en: 'Access & Screening', ar: 'الوصول والتحرّي' },
          items: [
            { en: 'Lower SES → complicated appendicitis, less access to high-volume centers', ar: 'انخفاض المستوى الاجتماعي الاقتصادي ← التهاب زائدة معقّد، وصول أقل للمراكز عالية الحجم' },
            { en: 'Insurance gaps → later-stage breast cancer diagnosis', ar: 'فجوات التأمين ← تشخيص سرطان ثديٍ بمرحلةٍ متأخرة' }
          ]
        },
        {
          icon: '💰', title: { en: 'Socioeconomic / SVI', ar: 'الاقتصاد الاجتماعي / SVI' },
          items: [
            { en: 'CDC Social Vulnerability Index (SVI) → worse outcomes, ↑ 30-day mortality/complications/readmissions', ar: 'مشعر الهشاشة الاجتماعية (SVI) من CDC ← مخرَجات أسوأ، ↑ وفيات/مضاعفات/إعادات قبول 30 يوماً' },
            { en: 'Low health literacy → longer LOS, more complications', ar: 'انخفاض الإلمام الصحي ← إقامة أطول، مضاعفات أكثر' }
          ]
        },
        {
          icon: '⚖️', title: { en: 'Racism & Disparities', ar: 'العنصرية والفوارق' },
          items: [
            { en: 'Black children: higher postop mortality even controlling for SES', ar: 'أطفال السود: وفيات بعد الجراحة أعلى حتى مع ضبط المستوى الاجتماعي الاقتصادي' },
            { en: 'Black females: 40% higher breast-cancer mortality vs White', ar: 'النساء السود: وفيات سرطان ثديٍ أعلى بنسبة 40% مقابل البيض' }
          ]
        },
        {
          icon: '🤝', title: { en: 'Interventions', ar: 'التدخّلات' },
          items: [
            { en: 'Screen social history, document SDOH in EHR, CBPR, patient navigators', ar: 'تحرّي القصة الاجتماعية، توثيق SDOH في السجل الإلكتروني، البحث التشاركي المجتمعي، مرشدو المرضى' },
            { en: 'Policy: Medicaid expansion, ACA → better access & outcomes', ar: 'السياسات: توسيع Medicaid، قانون ACA ← وصول ومخرَجات أفضل' }
          ]
        }
      ]
    },

    sections: [
      /* ===================== INTRODUCTION ===================== */
      {
        id: 'intro',
        title: { en: 'Introduction', ar: 'مقدمة' },
        intro: { en: 'What SDOH are, and why they matter across the perioperative continuum.', ar: 'ما هي المحدّدات الاجتماعية للصحة، ولماذا تهمّ عبر سلسلة الرعاية حول الجراحة.' },
        blocks: [
          {
            type: 'paragraph', hy: '★ تعريف WHO ومجالات SDOH — عالي العائد',
            html: {
              en: `The World Health Organization defines social determinants of health (SDOH) as the "conditions in which people are born, grow, work, live and age and the wider set of forces and systems shaping the conditions of daily life. These forces and systems include economic policies and systems, development agendas, social norms, social policies, and political systems."<sup>1</sup> SDOH domains include economic stability, employment status, physical environment, and education access and quality as well as healthcare access and quality.<sup>2</sup> Further, patients' demographic characteristics shape the ways in which they may experience various SDOH domains. Demographic differences can result in SDOH-related disparities that are important to both the patients themselves and the healthcare professionals caring for them.`,
              ar: `تُعرّف منظمة الصحة العالمية المحدّدات الاجتماعية للصحة (SDOH) بأنها «الظروف التي يولَد فيها الناس وينمون ويعملون ويعيشون ويشيخون، والمجموعة الأوسع من القوى والأنظمة التي تشكّل ظروف الحياة اليومية. وتشمل هذه القوى والأنظمة السياسات والأنظمة الاقتصادية، وأجندات التنمية، والأعراف الاجتماعية، والسياسات الاجتماعية، والأنظمة السياسية».<sup>1</sup> وتشمل مجالات SDOH الاستقرار الاقتصادي، وحالة التوظيف، والبيئة الفيزيائية، والوصول إلى التعليم وجودته، إضافةً إلى الوصول إلى الرعاية الصحية وجودتها.<sup>2</sup> وعلاوةً على ذلك، تُشكّل الخصائص الديموغرافية للمرضى الطرق التي قد يختبرون بها مجالات SDOH المختلفة. ويمكن للفروق الديموغرافية أن تؤدّي إلى فوارق متعلّقة بـ SDOH مهمة للمرضى أنفسهم وللمهنيين الصحيين الذين يرعونهم على حدٍّ سواء.`
            }
          },
          {
            type: 'paragraph',
            html: {
              en: `Along the perioperative continuum, spanning from making an appointment to consulting with a surgeon, to having an operation and finally recovering postoperatively, SDOH can affect the way that patients are able to interact with and benefit from the healthcare system. Surgeons can play a vital role in helping recognize, research, and advocate for change with regard to SDOH, with the goal of progressing toward surgical health equity. The relationship between SDOH domains and disparities in outcomes is clear; however, the interplay between these factors is complex.`,
              ar: `على طول سلسلة الرعاية حول الجراحة — الممتدّة من حجز موعد، إلى استشارة الجرّاح، إلى إجراء العملية، وأخيراً التعافي بعدها — يمكن لـ SDOH أن تؤثّر في الطريقة التي يستطيع بها المرضى التفاعل مع النظام الصحي والاستفادة منه. ويمكن للجرّاحين أداء دورٍ حيوي في المساعدة على التعرّف على SDOH والبحث فيها والمناصرة للتغيير بشأنها، بهدف التقدّم نحو العدالة الصحية الجراحية. والعلاقة بين مجالات SDOH والفوارق في المخرَجات واضحة؛ غير أن التداخل بين هذه العوامل معقّد.`
            }
          },
          {
            type: 'paragraph',
            html: {
              en: `To fully understand and effect change with regard to SDOH-related disparities, it is important to first understand how, when, and where SDOH most affect surgical patients throughout the perioperative period. In this chapter, we will describe how SDOH affect surgical patients and the role surgeons can play in mitigating SDOH-related disparities among patients.`,
              ar: `لفهم الفوارق المتعلّقة بـ SDOH وإحداث تغييرٍ بشأنها على نحوٍ كامل، من المهم أولاً فهم كيف ومتى وأين تؤثّر SDOH أكثر ما تؤثّر في المرضى الجراحيين طوال الفترة حول الجراحة. وفي هذا الفصل، سنصف كيف تؤثّر SDOH في المرضى الجراحيين والدور الذي يمكن أن يؤدّيه الجرّاحون في التخفيف من الفوارق المتعلّقة بها بين المرضى.`
            }
          }
        ]
      },
      /* ===================== ACCESS, SCREENING, LITERACY ===================== */
      {
        id: 'access',
        title: { en: 'Access to Care, Screening, and Health Literacy', ar: 'الوصول إلى الرعاية والتحرّي والإلمام الصحي' },
        intro: { en: 'How SDOH shape access, cancer/AAA screening, and the ability to navigate the system.', ar: 'كيف تُشكّل SDOH الوصول، وتحرّي السرطان وأمّ الدم، والقدرة على التعامل مع النظام.' },
        blocks: [
          { type: 'subheading', text: { en: 'Access to Care', ar: 'الوصول إلى الرعاية' } },
          {
            type: 'paragraph', hy: '★ الوصول والمستوى الاجتماعي الاقتصادي — عالي العائد',
            html: {
              en: `SDOH can have an enormous impact on basic access to medical care. Timely access to care is especially important in surgical patients, both in elective and emergency settings. Bouchard et al. found that pediatric patients from neighborhoods with lower educational levels and socioeconomic status were more likely to present with complicated appendicitis than simple appendicitis, suggesting a delay in care.<sup>3</sup> Similar findings have been observed in patients undergoing appendectomy,<sup>4</sup> cholecystectomy,<sup>5</sup> and colorectal surgery.<sup>6</sup> Williamson et al. found that patients with lower socioeconomic status were less able to access high-volume surgical centers—with their demonstrably better outcomes—compared with patients with high socioeconomic status.<sup>7</sup> Insurance status has a large role in access to screening and overall access: Ko et al. found that the majority of disparities seen among females with breast cancer being diagnosed at a later stage were associated with inadequate insurance coverage.<sup>8</sup> Notably, however, even in state and federal programs designed to facilitate equitable access, non-Hispanic Black females with breast cancer have been shown to have significantly higher rates of delay in diagnosis and delay in treatment initiation compared with White females.<sup>9</sup>`,
              ar: `يمكن لـ SDOH أن تؤثّر تأثيراً هائلاً في الوصول الأساسي إلى الرعاية الطبية. والوصول إلى الرعاية في الوقت المناسب مهمٌّ بوجهٍ خاص لدى المرضى الجراحيين، في البيئتين الانتخابية والإسعافية معاً. وجد Bouchard وزملاؤه أن مرضى الأطفال من أحياءٍ ذات مستوياتٍ تعليمية ومستوى اجتماعي اقتصادي أدنى كانوا أكثر عرضةً للتظاهر بالتهاب زائدةٍ معقّد لا بسيط، مما يُوحي بتأخّرٍ في الرعاية.<sup>3</sup> ولوحِظت نتائج مماثلة لدى مرضى استئصال الزائدة،<sup>4</sup> واستئصال المرارة،<sup>5</sup> وجراحة القولون والمستقيم.<sup>6</sup> ووجد Williamson وزملاؤه أن المرضى ذوي المستوى الاجتماعي الاقتصادي الأدنى كانوا أقل قدرةً على الوصول إلى المراكز الجراحية عالية الحجم — ذات المخرَجات الأفضل المُثبَتة — مقارنةً بذوي المستوى المرتفع.<sup>7</sup> ولحالة التأمين دورٌ كبير في الوصول إلى التحرّي والوصول عموماً: وجد Ko وزملاؤه أن غالبية الفوارق المُلاحَظة بين النساء المصابات بسرطان الثدي المُشخَّص في مرحلةٍ متأخرة ارتبطت بتغطيةٍ تأمينية غير كافية.<sup>8</sup> والجدير بالذكر، مع ذلك، أنه حتى في البرامج الولائية والفدرالية المُصمَّمة لتيسير الوصول المنصِف، تبيّن أن النساء السود غير اللاتينيات المصابات بسرطان الثدي لديهن معدّلاتٌ أعلى بدلالةٍ من التأخّر في التشخيص والتأخّر في بدء العلاج مقارنةً بالنساء البيض.<sup>9</sup>`
            }
          },
          {
            type: 'paragraph',
            html: {
              en: `Telehealth services have become more widespread with the onset of the COVID-19 pandemic. This trend may have ameliorated some transportation-related barriers to care, but it also exacerbated baseline disparities in access secondary to differential access to reliable Internet and technologic devices, which also enable patients to view medical information via patient portals. Although smartphone ownership and Internet access have increased across all groups since 2019, disparities persist.<sup>10,11</sup> In general, older, less educated, and lower income patients have more difficulty accessing online services,<sup>10</sup> a finding that has been borne out in studies of telemedicine visits as well. Patients who are older, non-English speaking, from lower income backgrounds, and are Asian, Latinx, or Black are less likely to use video telehealth services.<sup>12–18</sup>`,
              ar: `صارت خدمات التطبيب عن بُعد أوسع انتشاراً مع بداية جائحة كوفيد-19. وربما خفّف هذا الاتجاه بعض العوائق المتعلّقة بالنقل أمام الرعاية، لكنه فاقم أيضاً الفوارق الأساسية في الوصول بسبب التفاوت في الوصول إلى إنترنت موثوق وأجهزةٍ تقنية، وهي أيضاً تمكّن المرضى من الاطّلاع على المعلومات الطبية عبر بوّابات المرضى. ومع أن امتلاك الهواتف الذكية والوصول إلى الإنترنت ازدادا عبر جميع الفئات منذ 2019، تبقى الفوارق قائمة.<sup>10,11</sup> وعموماً، يجد المرضى الأكبر سناً والأقل تعليماً والأدنى دخلاً صعوبةً أكبر في الوصول إلى الخدمات الإلكترونية،<sup>10</sup> وهو ما تأكّد في دراسات زيارات التطبيب عن بُعد أيضاً. والمرضى الأكبر سناً، وغير الناطقين بالإنكليزية، ومن خلفياتٍ أدنى دخلاً، والآسيويون واللاتينيون والسود، أقل احتمالاً لاستخدام خدمات التطبيب عن بُعد بالفيديو.<sup>12–18</sup>`
            }
          },
          { type: 'subheading', text: { en: 'Screening', ar: 'التحرّي' } },
          {
            type: 'paragraph',
            html: {
              en: `Cancer screening has been shown to decrease the morbidity and mortality associated with cancer by facilitating diagnosis of presymptomatic, early-stage disease.<sup>19–23</sup> However, access to and implementation of cancer screening is often negatively affected by differential SDOH experience. In breast cancer, for example, higher stage at diagnosis and worse overall survival have been associated with "poverty, lack of education, neighborhood disadvantage, residential segregation by race, racial discrimination, lack of social support, and social isolation."<sup>24</sup> Castro et al. found that patients with lower income and education have lower rates of screening for lung cancer and higher false-positive rates.<sup>25</sup> Transgender patients represent another vulnerable group that faces significant barriers to accessing breast cancer screening.<sup>26</sup> Screening for benign disease processes is also affected by SDOH. With regard to abdominal aortic aneurysm (AAA) screening, Barshes et al. found that among patients in Texas, Black patients had lower rates of clinic visits and abdominal ultrasounds compared with White patients, and the majority of AAA repairs occurred in White patients.<sup>27</sup> Black patients and female patients with AAA have been shown to be more likely to be treated in an emergent setting, suggesting missed opportunities for identification of high-risk AAAs in the outpatient setting.<sup>28,29</sup>`,
              ar: `تبيّن أن تحرّي السرطان يخفّض المراضة والوفيات المرتبطة به بتيسير تشخيص المرض في مرحلةٍ مبكّرة قبل ظهور الأعراض.<sup>19–23</sup> غير أن الوصول إلى تحرّي السرطان وتطبيقه كثيراً ما يتأثّران سلباً بالتفاوت في تجربة SDOH. ففي سرطان الثدي مثلاً، ارتبطت المرحلة الأعلى عند التشخيص والبقيا الإجمالية الأسوأ بـ«الفقر، ونقص التعليم، وحرمان الحي، والفصل السكني بحسب العرق، والتمييز العنصري, ونقص الدعم الاجتماعي، والعزلة الاجتماعية».<sup>24</sup> ووجد Castro وزملاؤه أن المرضى ذوي الدخل والتعليم الأدنى لديهم معدّلاتٌ أقل لتحرّي سرطان الرئة ومعدّلاتٌ أعلى من النتائج الإيجابية الكاذبة.<sup>25</sup> ويمثّل المرضى المتحوّلون جنسياً فئةً هشّة أخرى تواجه عوائق كبيرة أمام الوصول إلى تحرّي سرطان الثدي.<sup>26</sup> ويتأثّر تحرّي العمليات المرضية السليمة بـ SDOH أيضاً. وفيما يخصّ تحرّي أمّ دم الأبهر البطني (AAA)، وجد Barshes وزملاؤه أنه بين مرضى تكساس، كان للمرضى السود معدّلاتٌ أدنى من زيارات العيادة وإيكو البطن مقارنةً بالبيض، وحدثت غالبية إصلاحات AAA في المرضى البيض.<sup>27</sup> وتبيّن أن المرضى السود والإناث المصابين بـ AAA أكثر احتمالاً للمعالجة في بيئةٍ إسعافية، مما يُوحي بفرصٍ ضائعة لتحديد أمّهات الدم عالية الخطر في بيئة العيادات الخارجية.<sup>28,29</sup>`
            }
          },
          { type: 'subheading', text: { en: 'Health Literacy', ar: 'الإلمام الصحي' } },
          {
            type: 'paragraph',
            html: {
              en: `Health literacy is another important asset that patients need in order to navigate an increasingly complicated healthcare system. Personal health literacy is defined by the Centers for Disease Control and Prevention (CDC) as the "degree to which individuals have the ability to find, understand, and use information and services to inform health-related decisions and actions for themselves and others."<sup>30</sup> Health literacy can affect a patient's ability to access services or follow through on referrals or screening recommendations and also to comprehend an informed consent form before surgery and to follow discharge instructions. Diressens et al. found that after hepatobiliary surgery, patients with low health literacy had longer lengths of stay and higher rates of complications compared with patients with high health literacy.<sup>31</sup>`,
              ar: `الإلمام الصحي أصلٌ مهمٌّ آخر يحتاجه المرضى للتعامل مع نظامٍ صحي متزايد التعقيد. ويُعرّف مركز مكافحة الأمراض والوقاية منها (CDC) الإلمام الصحي الشخصي بأنه «درجة قدرة الأفراد على إيجاد المعلومات والخدمات وفهمها واستخدامها لاتّخاذ قراراتٍ وإجراءاتٍ متعلّقة بالصحة لأنفسهم وللآخرين».<sup>30</sup> ويمكن للإلمام الصحي أن يؤثّر في قدرة المريض على الوصول إلى الخدمات أو متابعة الإحالات أو توصيات التحرّي، وكذلك على فهم استمارة الموافقة المستنيرة قبل الجراحة واتّباع تعليمات الخروج. ووجد Diressens وزملاؤه أنه بعد جراحة الكبد والصفراء، كان المرضى ذوو الإلمام الصحي المنخفض لديهم مدد إقامةٍ أطول ومعدّلات مضاعفاتٍ أعلى مقارنةً بذوي الإلمام الصحي المرتفع.<sup>31</sup>`
            }
          }
        ]
      },
      /* ===================== BEHAVIORS & INJURY PREVENTION ===================== */
      {
        id: 'behaviors',
        title: { en: 'Health Behaviors and Injury Prevention', ar: 'السلوكيات الصحية والوقاية من الإصابة' },
        intro: { en: 'How SDOH shape smoking, nutrition, glycemic control, and traumatic injury risk.', ar: 'كيف تُشكّل SDOH التدخين والتغذية وضبط السكر وخطر الإصابة الرضّية.' },
        blocks: [
          { type: 'subheading', text: { en: 'Health Behaviors', ar: 'السلوكيات الصحية' } },
          {
            type: 'paragraph',
            html: {
              en: `Smoking cessation, nutritional optimization, and glycemic control are important aspects of preoperative preparation for elective surgery. Poor nutrition, active smoking, and poor glycemic control in the preoperative period has been associated with myriad postoperative complications as well as prolonged recovery after surgery.<sup>32–38</sup> In general, patients who are female, with lower socioeconomic status, and with lower levels of educational attainment are less likely to attempt to and successfully quit smoking.<sup>39</sup> Black individuals are less likely than non-Hispanic Whites and Hispanic individuals to successfully quit smoking.<sup>39,40</sup> Additionally, Perez et al. found that Black and Hispanic patients with cancer are underrepresented in trials to address tobacco cessation, which limits generalizability of known techniques to patients in these groups.<sup>41</sup> Unsurprisingly, patients who have a lower socioeconomic status or live in rural areas are also more likely to have food insecurity,<sup>42</sup> which has been associated with rates and management of type 2 diabetes mellitus and ultimately on patients' ability to maintain adequate glycemic control.<sup>43</sup>`,
              ar: `الإقلاع عن التدخين، وتحسين التغذية، وضبط سكر الدم جوانبُ مهمة من التحضير قبل الجراحة الانتخابية. وقد ارتبط سوء التغذية، والتدخين الفعّال، وسوء ضبط سكر الدم في الفترة قبل الجراحة بمضاعفاتٍ عديدة بعد الجراحة إضافةً إلى إطالة التعافي بعدها.<sup>32–38</sup> وعموماً، المرضى من الإناث، وذوو المستوى الاجتماعي الاقتصادي الأدنى، وذوو مستويات التحصيل التعليمي الأدنى، أقل احتمالاً لمحاولة الإقلاع عن التدخين والنجاح فيه.<sup>39</sup> والأفراد السود أقل احتمالاً من البيض غير اللاتينيين واللاتينيين للنجاح في الإقلاع عن التدخين.<sup>39,40</sup> وإضافةً إلى ذلك، وجد Perez وزملاؤه أن المرضى السود واللاتينيين المصابين بالسرطان مُمثَّلون تمثيلاً ناقصاً في تجارب معالجة الإقلاع عن التبغ، مما يحدّ من قابلية تعميم التقنيات المعروفة على المرضى في هذه الفئات.<sup>41</sup> وليس مفاجئاً أن المرضى ذوي المستوى الاجتماعي الاقتصادي الأدنى أو القاطنين في المناطق الريفية أكثر احتمالاً أيضاً لانعدام الأمن الغذائي،<sup>42</sup> الذي ارتبط بمعدّلات وتدبير الداء السكري من النمط الثاني، وفي النهاية بقدرة المرضى على الحفاظ على ضبطٍ كافٍ لسكر الدم.<sup>43</sup>`
            }
          },
          { type: 'subheading', text: { en: 'Trauma and Injury Prevention', ar: 'الرضوح والوقاية من الإصابة' } },
          {
            type: 'paragraph',
            html: {
              en: `A number of SDOH domains, such as safety or economic stability of a physical environment, can influence a patient's risk of traumatic injury. These types of injuries represent preventable harm that merit further study and legislation to effect broad impact. One example is the risk of violent injury. As an example, children from socioeconomically disadvantaged backgrounds had higher rates of firearm-related injuries, motor vehicle–related injuries, and violence-related injuries.<sup>44</sup> In a review of patients presenting to an urban academic trauma center with gunshot wounds to the head, "assault related gunshot wounds to the head were more likely to involve Black or Latinx men of lower socioeconomic status" compared with White males.<sup>45</sup> Additionally, Bailey et al. found that "Black men are 2.5 times more likely to be killed by police than white men, Native American men 1.5 times, and Latino men 1.3 times more likely. Black women are 1.4 times more likely than white women to be killed by police,"<sup>46</sup> and Price et al. showed that 23% of all law enforcement officer killings using firearms in the United States involved non-Hispanic Black Americans during 2011–20.<sup>47</sup>`,
              ar: `يمكن لعددٍ من مجالات SDOH، كالأمان أو الاستقرار الاقتصادي للبيئة الفيزيائية، أن يؤثّر في خطر الإصابة الرضّية لدى المريض. وتمثّل هذه الأنواع من الإصابات أذيةً يمكن الوقاية منها تستحقّ مزيداً من الدراسة والتشريع لإحداث أثرٍ واسع. ومن الأمثلة خطر الإصابة العنيفة. فمثلاً، كان للأطفال من خلفياتٍ محرومة اجتماعياً واقتصادياً معدّلاتٌ أعلى من الإصابات المتعلّقة بالأسلحة النارية، والمركبات الآلية، والعنف.<sup>44</sup> وفي مراجعةٍ لمرضى تقدّموا إلى مركز رضوحٍ أكاديمي حضري بجروحٍ نارية في الرأس، كانت «الجروح النارية المتعلّقة بالاعتداء في الرأس أكثر احتمالاً لأن تشمل رجالاً سوداً أو لاتينيين من مستوىً اجتماعي اقتصادي أدنى» مقارنةً بالرجال البيض.<sup>45</sup> وإضافةً إلى ذلك، وجد Bailey وزملاؤه أن «الرجال السود أكثر احتمالاً للقتل على يد الشرطة بـ2.5 مرة من الرجال البيض، ورجال السكان الأصليين بـ1.5 مرة، والرجال اللاتينيون بـ1.3 مرة. والنساء السود أكثر احتمالاً بـ1.4 مرة من النساء البيض للقتل على يد الشرطة»،<sup>46</sup> وأظهر Price وزملاؤه أن 23% من جميع حالات قتل ضباط إنفاذ القانون باستخدام الأسلحة النارية في الولايات المتحدة شملت أمريكيين سوداً غير لاتينيين خلال 2011–20.<sup>47</sup>`
            }
          }
        ]
      },
      /* ===================== SOCIOECONOMIC & RACISM ===================== */
      {
        id: 'socioeconomic',
        title: { en: 'Socioeconomic Factors, Racism, and Discrimination', ar: 'العوامل الاقتصادية الاجتماعية والعنصرية والتمييز' },
        intro: { en: 'The Social Vulnerability Index, readmissions, and racial disparities in surgical outcomes.', ar: 'مشعر الهشاشة الاجتماعية، وإعادات القبول، والفوارق العرقية في المخرَجات الجراحية.' },
        blocks: [
          { type: 'subheading', text: { en: 'Socioeconomic Factors', ar: 'العوامل الاقتصادية الاجتماعية' } },
          {
            type: 'paragraph', hy: '★ مشعر الهشاشة الاجتماعية (SVI) — عالي العائد',
            html: {
              en: `Socioeconomic factors represent a component of SDOH that can exert some of the most significant effects on postoperative quality metrics such as hospital readmission rates.<sup>48</sup> In a review of patients with hypertrophic pyloric stenosis, Gilna et al. found that babies from low-income families had higher rates of readmission compared with higher income families.<sup>49</sup> Patients with low health literacy as well as low home social support and connectivity have been shown to have significantly higher rates of unplanned readmission rates after major surgery.<sup>50–52</sup> The Social Vulnerability Index (SVI) was created by the CDC using US census demographic variables to quantify patients who may need additional support.<sup>53</sup> Studies have shown that higher levels of social vulnerability were associated with worse surgical outcomes<sup>54</sup> and higher rates of 30-day mortality, postoperative complications, and readmissions.<sup>55</sup> Azap et al. had similar findings in patients undergoing hepatic resection; among patients with the same insurance coverage, patients who had higher levels of social vulnerability were found to have worse outcomes, including higher rates of complications and mortality.<sup>56</sup> Dalmacy et al. found that among patients who underwent hepatopancreatic surgery, those with high social vulnerability were more likely to receive fragmented postoperative care, defined as readmission to a hospital different from the index surgical institution.<sup>57</sup> Williamson et al. observed that patients with lower socioeconomic status had higher rates of in-hospital mortality and complications compared with patients with higher socioeconomic status, independent of whether they were treated at a high-volume surgical center.<sup>7</sup> Finally, socioeconomic differences can also translate into disparities in morbidity and mortality. Jerath et al. found that patients with a lower socioeconomic status lived fewer days after noncardiac surgery.<sup>58</sup>`,
              ar: `تمثّل العوامل الاقتصادية الاجتماعية مكوّناً من SDOH يمكن أن يمارس بعض أهمّ الآثار في مقاييس الجودة بعد الجراحة كمعدّلات إعادة القبول إلى المستشفى.<sup>48</sup> وفي مراجعةٍ لمرضى تضيّق البواب الضخامي، وجد Gilna وزملاؤه أن الرضّع من أسرٍ منخفضة الدخل لديهم معدّلات إعادة قبولٍ أعلى مقارنةً بالأسر الأعلى دخلاً.<sup>49</sup> وتبيّن أن المرضى ذوي الإلمام الصحي المنخفض وكذلك انخفاض الدعم الاجتماعي المنزلي والترابط لديهم معدّلات إعادة قبولٍ غير مخطّطة أعلى بدلالةٍ بعد الجراحة الكبرى.<sup>50–52</sup> وقد أنشأ CDC مشعر الهشاشة الاجتماعية (SVI) باستخدام متغيّرات التعداد الديموغرافي الأمريكي لقياس المرضى الذين قد يحتاجون دعماً إضافياً.<sup>53</sup> وأظهرت الدراسات أن مستوياتٍ أعلى من الهشاشة الاجتماعية ارتبطت بمخرَجاتٍ جراحية أسوأ<sup>54</sup> ومعدّلاتٍ أعلى من وفيات 30 يوماً والمضاعفات بعد الجراحة وإعادات القبول.<sup>55</sup> وكان لـ Azap وزملائه نتائج مماثلة في مرضى استئصال الكبد؛ فبين المرضى ذوي التغطية التأمينية نفسها، وُجِد أن المرضى ذوي المستويات الأعلى من الهشاشة الاجتماعية لديهم مخرَجاتٌ أسوأ، بما في ذلك معدّلاتٌ أعلى من المضاعفات والوفيات.<sup>56</sup> ووجد Dalmacy وزملاؤه أنه بين مرضى جراحة الكبد والبنكرياس، كان ذوو الهشاشة الاجتماعية العالية أكثر احتمالاً لتلقّي رعايةٍ مجزّأة بعد الجراحة، مُعرَّفة بإعادة القبول إلى مستشفىً مختلف عن المؤسسة الجراحية الأصلية.<sup>57</sup> ولاحظ Williamson وزملاؤه أن المرضى ذوي المستوى الاجتماعي الاقتصادي الأدنى لديهم معدّلاتٌ أعلى من الوفيات والمضاعفات داخل المستشفى مقارنةً بذوي المستوى الأعلى، بمعزلٍ عن معالجتهم في مركزٍ جراحي عالي الحجم أم لا.<sup>7</sup> وأخيراً، يمكن للفروق الاقتصادية الاجتماعية أن تترجَم أيضاً إلى فوارق في المراضة والوفيات. فقد وجد Jerath وزملاؤه أن المرضى ذوي المستوى الاجتماعي الاقتصادي الأدنى عاشوا أياماً أقل بعد الجراحة غير القلبية.<sup>58</sup>`
            }
          },
          { type: 'subheading', text: { en: 'Racism and Discrimination', ar: 'العنصرية والتمييز' } },
          {
            type: 'paragraph', hy: '★ الفوارق العرقية في المخرَجات — عالي العائد',
            html: {
              en: `Notably, exposure to prejudice, bias, and overt racism are SDOH domains that are differentially experienced by racially and ethnically minoritized individuals, leading to disparities even in circumstances of economic parity. Willer et al. demonstrated that pediatric patients from families with lower socioeconomic status had significantly higher rates of postoperative mortality, and Black children had higher postoperative mortality compared with White children, even when controlling for socioeconomic status.<sup>59</sup> Non-Hispanic Black females are more likely than White females to be diagnosed with triple-negative breast cancer, which is associated with an overall worse prognosis and poor response to hormone-based therapies.<sup>60</sup> Notably, however, although Black females with breast cancer have a 40% higher mortality rate compared with White females,<sup>61–63</sup> most of the Black-White breast cancer mortality difference can be attributed to differential survival from estrogen receptor–positive breast cancer (i.e., the least aggressive subtype for which we have some of the most established therapy).<sup>64</sup> Similar trends have been observed after coronary artery bypass surgery, where Black females have higher odds of postoperative mortality compared with White males.<sup>65</sup> Among patients with lung cancer, Black males have the highest incidence and mortality of any racial/ethnic group even when controlling for smoke exposure. They are also more likely to present at a later stage and to be diagnosed at a younger age.<sup>66</sup>`,
              ar: `والجدير بالذكر أن التعرّض للتحامل والتحيّز والعنصرية الصريحة مجالاتُ SDOH يختبرها بتفاوتٍ الأفرادُ المُهمَّشون عرقياً وإثنياً، مما يؤدّي إلى فوارق حتى في ظروف التكافؤ الاقتصادي. أظهر Willer وزملاؤه أن مرضى الأطفال من أسرٍ ذات مستوىً اجتماعي اقتصادي أدنى لديهم معدّلاتٌ أعلى بدلالةٍ من الوفيات بعد الجراحة، وأن الأطفال السود لديهم وفياتٌ بعد الجراحة أعلى مقارنةً بالأطفال البيض، حتى عند ضبط المستوى الاجتماعي الاقتصادي.<sup>59</sup> والنساء السود غير اللاتينيات أكثر احتمالاً من النساء البيض للتشخيص بسرطان ثديٍ ثلاثي السلبية، المرتبط بإنذارٍ أسوأ إجمالاً واستجابةٍ ضعيفة للعلاجات الهرمونية.<sup>60</sup> والجدير بالذكر، مع ذلك، أنه مع كون النساء السود المصابات بسرطان الثدي لديهن معدّل وفياتٍ أعلى بنسبة 40% مقارنةً بالنساء البيض،<sup>61–63</sup> فإن معظم فرق وفيات سرطان الثدي بين السود والبيض يمكن عزوه إلى التفاوت في البقيا من سرطان الثدي الإيجابي لمستقبل الإستروجين (أي النمط الفرعي الأقل عدوانيةً والذي لدينا له بعض أرسخ العلاجات).<sup>64</sup> ولوحِظت اتجاهاتٌ مماثلة بعد جراحة مجازة الشريان الإكليلي، حيث للنساء السود احتمالاتٌ أعلى للوفاة بعد الجراحة مقارنةً بالرجال البيض.<sup>65</sup> وبين مرضى سرطان الرئة، للرجال السود أعلى إصابةٍ ووفيات من أي مجموعةٍ عرقية/إثنية حتى عند ضبط التعرّض للدخان. وهم أيضاً أكثر احتمالاً للتظاهر في مرحلةٍ متأخرة والتشخيص في عمرٍ أصغر.<sup>66</sup>`
            }
          },
          {
            type: 'paragraph',
            html: {
              en: `Although differences in baseline rates of biologically aggressive disease play a small part in observed racial and ethnic differences in surgical outcome, most of the racial disparities observed in surgical outcomes are believed to be the result of the individual and systemic bias experienced by minoritized patients, often manifesting in the form of trauma and inadequate care. Black patients are more likely than White patients to be treated without pain medications by emergency medical services (EMS),<sup>67</sup> are more likely to be transported to safety-net hospitals,<sup>68</sup> and are more likely to be undertriaged when severely injured.<sup>69</sup> Black and male trauma patients have the highest rates of mortality in the United States.<sup>70</sup> Similarly, among pediatric penetrating trauma patients, Hispanic and Black patients had higher mortality rates compared with White patients.<sup>71</sup>`,
              ar: `ومع أن الفروق في المعدّلات الأساسية للمرض العدواني بيولوجياً تؤدّي دوراً صغيراً في الفروق العرقية والإثنية المُلاحَظة في المُخرَج الجراحي، يُعتقَد أن معظم الفوارق العرقية المُلاحَظة في المخرَجات الجراحية ناتجةٌ عن التحيّز الفردي والمنظومي الذي يختبره المرضى المُهمَّشون، وكثيراً ما يتجلّى على شكل صدمةٍ ورعايةٍ غير كافية. فالمرضى السود أكثر احتمالاً من البيض للمعالجة دون أدوية ألمٍ من قِبل خدمات الإسعاف الطبية (EMS)،<sup>67</sup> وأكثر احتمالاً للنقل إلى مستشفيات شبكة الأمان،<sup>68</sup> وأكثر احتمالاً للتصنيف الناقص (undertriage) عند الإصابة الشديدة.<sup>69</sup> ولمرضى الرضوح السود والذكور أعلى معدّلات وفياتٍ في الولايات المتحدة.<sup>70</sup> وبالمثل، بين مرضى الرضوح النافذة من الأطفال، كان للمرضى اللاتينيين والسود معدّلات وفياتٍ أعلى مقارنةً بالبيض.<sup>71</sup>`
            }
          }
        ]
      },
      /* ===================== INTERVENTIONS ===================== */
      {
        id: 'interventions',
        title: { en: 'Interventions to Promote Equity', ar: 'تدخّلات لتعزيز العدالة' },
        intro: { en: 'Multilevel, evidence-based interventions from the individual to the policy level.', ar: 'تدخّلاتٌ متعدّدة المستويات قائمة على الأدلة من المستوى الفردي إلى مستوى السياسات.' },
        blocks: [
          {
            type: 'paragraph', hy: '★ تدخّلات العدالة — عالي العائد',
            html: {
              en: `Mitigation of SDOH-related disparities and promotion of equity can be accomplished only with evidence-based, multilevel interventions and need to include partnerships between patient advocates, researchers, community stakeholders, government policymakers, health systems, and public health officials. Addressing patient-specific disparities alone will not achieve health equity. An important first step will be assessing the scope of the problem for specific diseases and within defined geographic locations to facilitate referring patients to appropriate services. Surgeons can begin to do this at the individual level with their own patients by taking a thorough social history to include screening for social risk and unmet social need with regard to various SDOH. Currently, patients are screened for other preoperative needs, such as risk assessment and optimization by a cardiologist or pulmonologist. Assessing for patient needs around their SDOH should be performed in a similarly systematic and routinized way. Despite being increasingly integrated into electronic health records (EHRs), SDOH documentation is performed by few providers at patient visits.<sup>72–74</sup> Documenting SDOH and responding to unmet social need within existing EHR pathways must be prioritized at both the provider and health-system level by, for example, integrating prompts for referrals to appropriate (and available) services within the EHR.`,
              ar: `لا يمكن تحقيق التخفيف من الفوارق المتعلّقة بـ SDOH وتعزيز العدالة إلا بتدخّلاتٍ متعدّدة المستويات قائمة على الأدلة، وتحتاج إلى تضمين شراكاتٍ بين مناصري المرضى، والباحثين، وأصحاب المصلحة في المجتمع، وصانعي السياسات الحكوميين، والأنظمة الصحية، ومسؤولي الصحة العامة. ومعالجة الفوارق الخاصة بالمريض وحدها لن تحقّق العدالة الصحية. وستكون خطوةٌ أولى مهمة هي تقييم نطاق المشكلة لأمراضٍ محددة وضمن مواقع جغرافية مُعرَّفة لتيسير إحالة المرضى إلى الخدمات المناسبة. ويمكن للجرّاحين البدء بذلك على المستوى الفردي مع مرضاهم بأخذ قصةٍ اجتماعية دقيقة تتضمّن تحرّي الخطر الاجتماعي والحاجة الاجتماعية غير الملبّاة فيما يخصّ مختلف SDOH. وحالياً، يُتحرّى لدى المرضى عن احتياجاتٍ أخرى قبل الجراحة، كتقييم الخطر وتحسينه من قِبل طبيب قلبٍ أو رئة. وينبغي إجراء تقييم احتياجات المريض حول SDOH بطريقةٍ منهجية وروتينية مماثلة. ورغم الدمج المتزايد في السجلّات الصحية الإلكترونية (EHRs)، يُجري توثيق SDOH عددٌ قليل من مقدّمي الرعاية في زيارات المرضى.<sup>72–74</sup> ويجب إعطاء الأولوية لتوثيق SDOH والاستجابة للحاجة الاجتماعية غير الملبّاة ضمن مسارات السجل الإلكتروني القائمة على مستوى مقدّم الرعاية والنظام الصحي معاً، مثلاً بدمج تنبيهاتٍ للإحالة إلى الخدمات المناسبة (والمتوفّرة) ضمن السجل الإلكتروني.`
            }
          },
          {
            type: 'paragraph',
            html: {
              en: `To have generalizable information about the natural history of disease and the efficacy of novel treatments and technologies, clinical trials need to have adequate representation of marginalized populations. White patients continue to be overrepresented in clinical trials for cancer treatment.<sup>75–79</sup> Researchers have sought to mitigate these disparities in representation by encouraging techniques such as equity-focused investigator training, community buy-in and engagement, advertising studies using trusted community sources, encouraging institutional commitment to equitable patient recruitment, and engaging clinical trial navigators.<sup>80–84</sup> Further, there needs to be an increased focus on community-based participatory research (CBPR) as it relates to barriers to accessing surgical care. CBPR has been shown to be an effective investigative approach through which researchers partner with underserved communities to elucidate factors that may contribute to disparate outcomes and to prioritize research viewed as important by community members.<sup>85,86</sup> Regardless of discipline, researchers can use CBPR techniques to shed light on lived experiences and disparities related to myriad factors that affect surgical patients such as gun violence, organ transplantation, or cancer screening.`,
              ar: `للحصول على معلوماتٍ قابلة للتعميم عن السير الطبيعي للمرض وفعالية العلاجات والتقنيات الجديدة، تحتاج التجارب السريرية إلى تمثيلٍ كافٍ للفئات المُهمَّشة. ولا يزال المرضى البيض مُمثَّلين تمثيلاً مفرطاً في التجارب السريرية لعلاج السرطان.<sup>75–79</sup> وقد سعى الباحثون للتخفيف من هذه الفوارق في التمثيل بتشجيع تقنياتٍ كتدريب الباحثين المركّز على العدالة، وقبول المجتمع وانخراطه، والإعلان عن الدراسات باستخدام مصادر مجتمعية موثوقة, وتشجيع التزام المؤسسات بتجنيد المرضى المنصِف, وإشراك مرشدي التجارب السريرية.<sup>80–84</sup> وعلاوةً على ذلك، ينبغي زيادة التركيز على البحث التشاركي المجتمعي (CBPR) فيما يتعلّق بعوائق الوصول إلى الرعاية الجراحية. وقد تبيّن أن CBPR مقاربةٌ استقصائية فعّالة يشارك الباحثون من خلالها المجتمعات ناقصة الخدمة لاستجلاء العوامل التي قد تُسهِم في تفاوت المخرَجات وإعطاء الأولوية للبحث الذي يراه أفراد المجتمع مهماً.<sup>85,86</sup> وبغضّ النظر عن الاختصاص، يمكن للباحثين استخدام تقنيات CBPR لإلقاء الضوء على التجارب المعيشة والفوارق المتعلّقة بعواملَ عديدة تؤثّر في المرضى الجراحيين كعنف السلاح، أو زرع الأعضاء, أو تحرّي السرطان.`
            }
          },
          {
            type: 'paragraph',
            html: {
              en: `Adding or expanding patient navigator services at the hospital level can significantly affect patient outcomes. Mohan et al. found that intervening on SDOH to improve breast, cervical, and colorectal cancer screening was cost-effective, associated with earlier diagnosis and treatment, improved health outcomes, and improved quality-adjusted life years.<sup>87</sup> These interventions included developing patient navigator programs to provide patient support and improve quality of care and increase rates of cancer screening as well as programs to leverage principles of behavioral economics.<sup>88,89</sup>`,
              ar: `يمكن لإضافة أو توسيع خدمات مرشدي المرضى على مستوى المستشفى أن يؤثّر تأثيراً كبيراً في مخرَجات المرضى. وجد Mohan وزملاؤه أن التدخّل على SDOH لتحسين تحرّي سرطان الثدي وعنق الرحم والقولون والمستقيم كان فعّالاً من حيث التكلفة، ومرتبطاً بتشخيصٍ وعلاجٍ أبكر، وتحسّن المخرَجات الصحية، وتحسّن سنوات الحياة المُعدَّلة بالجودة.<sup>87</sup> وشملت هذه التدخّلات تطوير برامج مرشدي المرضى لتقديم الدعم وتحسين جودة الرعاية وزيادة معدّلات تحرّي السرطان، إضافةً إلى برامج للاستفادة من مبادئ الاقتصاد السلوكي.<sup>88,89</sup>`
            }
          },
          {
            type: 'paragraph',
            html: {
              en: `At the policy level, expanding access to healthcare, such as Medicaid expansion, has been associated with improved care for cancer patients.<sup>90</sup> Similarly, Le Blanc et al. found that Medicaid expansion was associated with a reduction in late-stage diagnosis of breast cancer.<sup>91</sup> The enactment of the Affordable Care Act in 2010 has been shown to have increased insurance coverage, patient access to cancer care, and gender-affirming surgery and has had a positive impact overall on cancer and surgical outcomes among vulnerable patient populations.<sup>92–96</sup> Additionally, the recent 2022 Supreme Court decision to overturn Roe v. Wade has exacerbated geographic and socioeconomic disparities in access to safe abortions.<sup>97–100</sup> Further, state and federal firearm regulations have significant effects on the accessibility of firearms and ultimately on gun-related deaths.<sup>101–103</sup>`,
              ar: `على مستوى السياسات، ارتبط توسيع الوصول إلى الرعاية الصحية، كتوسيع Medicaid، بتحسّن رعاية مرضى السرطان.<sup>90</sup> وبالمثل، وجد Le Blanc وزملاؤه أن توسيع Medicaid ارتبط بانخفاضٍ في تشخيص سرطان الثدي في مرحلةٍ متأخرة.<sup>91</sup> وقد تبيّن أن سنّ قانون الرعاية الميسورة (ACA) عام 2010 زاد التغطية التأمينية، ووصول المرضى إلى رعاية السرطان، والجراحة المؤكِّدة للجنس، وكان له أثرٌ إيجابي إجمالاً على مخرَجات السرطان والجراحة بين الفئات الهشّة من المرضى.<sup>92–96</sup> وإضافةً إلى ذلك، فاقم قرار المحكمة العليا الأخير عام 2022 بإلغاء قضية Roe ضد Wade الفوارق الجغرافية والاقتصادية الاجتماعية في الوصول إلى الإجهاض الآمن.<sup>97–100</sup> وعلاوةً على ذلك، للوائح الأسلحة النارية الولائية والفدرالية آثارٌ كبيرة في إتاحة الأسلحة النارية، وفي النهاية في الوفيات المتعلّقة بالسلاح.<sup>101–103</sup>`
            }
          }
        ]
      },
      /* ===================== CONCLUSION ===================== */
      {
        id: 'conclusion',
        title: { en: 'Conclusion', ar: 'الخلاصة' },
        intro: null,
        blocks: [
          {
            type: 'paragraph',
            html: {
              en: `In summary, SDOH have a significant impact on the care of surgical patients throughout the entire trajectory of surgical care. Surgeons can identify opportunities for intervention and improvements in health equity for all populations in collaboration with fellow clinicians, researchers, policymakers, and patients themselves to promote equitable surgical care and optimize surgical outcomes for the patients we are privileged to treat.`,
              ar: `وخلاصةً، للمحدّدات الاجتماعية للصحة أثرٌ كبير في رعاية المرضى الجراحيين عبر مسار الرعاية الجراحية بأكمله. ويمكن للجرّاحين تحديد فرص التدخّل والتحسينات في العدالة الصحية لجميع الفئات بالتعاون مع زملائهم الأطباء، والباحثين، وصانعي السياسات، والمرضى أنفسهم، لتعزيز رعايةٍ جراحية منصِفة وتحسين المخرَجات الجراحية للمرضى الذين نحظى بشرف معالجتهم.`
            }
          }
        ]
      }
    ],

    quizMeta: {
      title: 'بنك الأسئلة — المحدّدات الاجتماعية للصحة',
      intro: 'أسئلة مستخرجة من فقرات الفصل المهمة (التعريف، الوصول، التحرّي، الإلمام الصحي، SVI، الفوارق العرقية، التدخّلات). بدّل اللغة من الأعلى.'
    },

    quiz: [
      {
        type: 'اختيار من متعدد', category: 'التعريف',
        q: B('Which of the following is a domain of social determinants of health (SDOH)?', 'أيٌّ مما يلي يُعدّ مجالاً من مجالات المحدّدات الاجتماعية للصحة (SDOH)؟'),
        options: [
          B('Surgeon experience', 'خبرة الجرّاح'),
          B('Economic stability / education / healthcare access & quality', 'الاستقرار الاقتصادي / التعليم / الوصول للرعاية وجودتها'),
          B('Operative time', 'زمن العملية'),
          B('Anesthesia type', 'نوع التخدير')
        ],
        correct: 1,
        exp: B('WHO/SDOH domains include economic stability, employment, physical environment, education access/quality, and healthcare access/quality — the conditions in which people are born, grow, work, live, and age.', 'تشمل مجالات SDOH (WHO): الاستقرار الاقتصادي، التوظيف، البيئة الفيزيائية، الوصول للتعليم وجودته، والوصول للرعاية وجودتها — أي الظروف التي يولَد فيها الناس وينمون ويعملون ويعيشون ويشيخون.')
      },
      {
        type: 'اختيار من متعدد', category: 'الوصول',
        q: B('Children from lower-SES neighborhoods are more likely to present with which form of appendicitis?', 'الأطفال من أحياء ذات مستوى اجتماعي اقتصادي أدنى أكثر احتمالاً للتظاهر بأي شكلٍ من التهاب الزائدة؟'),
        options: [B('Simple appendicitis', 'التهاب زائدة بسيط'), B('Complicated appendicitis (delayed care)', 'التهاب زائدة معقّد (تأخّر الرعاية)'), B('No difference', 'لا فرق'), B('Recurrent appendicitis', 'التهاب زائدة ناكس')],
        correct: 1,
        exp: B('Lower educational/socioeconomic status was associated with complicated (not simple) appendicitis, suggesting delayed access to care. Lower SES also reduces access to high-volume centers.', 'ارتبط انخفاض المستوى التعليمي/الاجتماعي الاقتصادي بالتهاب الزائدة المعقّد (لا البسيط)، مما يُوحي بتأخّر الوصول للرعاية. كما يقلّل انخفاض المستوى الوصول للمراكز عالية الحجم.')
      },
      {
        type: 'اختيار من متعدد', category: 'الإلمام الصحي',
        q: B('Low health literacy after hepatobiliary surgery was associated with:', 'ارتبط انخفاض الإلمام الصحي بعد جراحة الكبد والصفراء بـ:'),
        options: [
          B('Shorter length of stay', 'إقامة أقصر'),
          B('Longer length of stay and more complications', 'إقامة أطول ومضاعفات أكثر'),
          B('No effect', 'لا أثر'),
          B('Lower cost', 'تكلفة أقل')
        ],
        correct: 1,
        exp: B('Patients with low health literacy had longer LOS and higher complication rates. Health literacy affects access, consent comprehension, and following discharge instructions.', 'كان للمرضى ذوي الإلمام الصحي المنخفض إقامةٌ أطول ومعدّلات مضاعفاتٍ أعلى. ويؤثّر الإلمام الصحي في الوصول، وفهم الموافقة، واتّباع تعليمات الخروج.')
      },
      {
        type: 'اختيار من متعدد', category: 'الاقتصاد الاجتماعي',
        q: B('The CDC Social Vulnerability Index (SVI) higher levels were associated with:', 'ارتبطت المستويات الأعلى من مشعر الهشاشة الاجتماعية (SVI) لـ CDC بـ:'),
        options: [
          B('Better outcomes', 'مخرَجات أفضل'),
          B('Higher 30-day mortality, complications, and readmissions', 'وفيات وإعادات قبول ومضاعفات أعلى خلال 30 يوماً'),
          B('No change', 'لا تغيير'),
          B('Lower readmissions', 'إعادات قبول أقل')
        ],
        correct: 1,
        exp: B('Higher social vulnerability → worse surgical outcomes, including higher 30-day mortality, complications, and readmissions — even among patients with the same insurance coverage.', 'الهشاشة الاجتماعية الأعلى ← مخرَجات أسوأ، بما فيها وفيات ومضاعفات وإعادات قبول أعلى خلال 30 يوماً — حتى بين المرضى ذوي التغطية التأمينية نفسها.')
      },
      {
        type: 'صح/خطأ', category: 'الفوارق العرقية',
        q: B('Black children had higher postoperative mortality than White children even when controlling for socioeconomic status.', 'كان للأطفال السود وفياتٌ بعد الجراحة أعلى من الأطفال البيض حتى عند ضبط المستوى الاجتماعي الاقتصادي.'),
        options: [B('True', 'صح'), B('False', 'خطأ')],
        correct: 0,
        exp: B('True (Willer et al.). Racial disparities persist beyond economic factors, largely from individual and systemic bias. Black females also have ~40% higher breast-cancer mortality vs White females.', 'صح (Willer وزملاؤه). تستمر الفوارق العرقية بعد العوامل الاقتصادية، ويُعزى معظمها للتحيّز الفردي والمنظومي. وللنساء السود أيضاً وفيات سرطان ثديٍ أعلى بنحو 40% مقابل البيض.')
      },
      {
        type: 'اختيار من متعدد', category: 'التدخّلات',
        q: B('Which is an evidence-based intervention to promote surgical health equity?', 'أيٌّ يُعدّ تدخّلاً قائماً على الأدلة لتعزيز العدالة الصحية الجراحية؟'),
        options: [
          B('Ignoring social history to save time', 'تجاهل القصة الاجتماعية لتوفير الوقت'),
          B('Screening/documenting SDOH in the EHR, CBPR, patient navigators, Medicaid expansion', 'تحرّي/توثيق SDOH في السجل الإلكتروني، CBPR، مرشدو المرضى، توسيع Medicaid'),
          B('Restricting trials to White patients', 'حصر التجارب بالمرضى البيض'),
          B('Eliminating telehealth', 'إلغاء التطبيب عن بُعد')
        ],
        correct: 1,
        exp: B('Effective interventions are multilevel: thorough social history + EHR SDOH documentation/referral prompts, community-based participatory research (CBPR), patient navigators, and policy (Medicaid expansion, ACA).', 'التدخّلات الفعّالة متعدّدة المستويات: قصة اجتماعية دقيقة + توثيق SDOH/تنبيهات الإحالة في السجل الإلكتروني، والبحث التشاركي المجتمعي (CBPR)، ومرشدو المرضى، والسياسات (توسيع Medicaid، ACA).')
      },
      {
        type: 'صح/خطأ', category: 'الوصول',
        q: B('Telehealth uniformly eliminated disparities in access to surgical care.', 'ألغى التطبيب عن بُعد الفوارق في الوصول إلى الرعاية الجراحية بشكلٍ موحَّد.'),
        options: [B('True', 'صح'), B('False', 'خطأ')],
        correct: 1,
        exp: B('False. Telehealth eased some transportation barriers but exacerbated disparities due to unequal access to reliable Internet/devices; older, non-English-speaking, lower-income, Asian, Latinx, and Black patients use video telehealth less.', 'خطأ. خفّف التطبيب عن بُعد بعض عوائق النقل لكنه فاقم الفوارق بسبب التفاوت في الوصول لإنترنت/أجهزة موثوقة؛ والمرضى الأكبر سناً وغير الناطقين بالإنكليزية والأدنى دخلاً والآسيويون واللاتينيون والسود يستخدمونه أقل.')
      }
    ]
  };
})();
