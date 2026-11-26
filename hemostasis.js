/* ============================================================
   الإرقاء والخثار — Hemostasis & Thrombosis — تغطية شاملة كاملة
   المصدر: Sabiston Textbook of Surgery, 22nd ed., Chapter 100
   المؤلفون: Ashley A. Peters, Sarah A. Loh, Alan Dardik, Vivian Gahtan
   ------------------------------------------------------------
   تغطية كاملة لكل أقسام الفصل وكل حقيقة فيه — بلا حذف ولا اختصار —
   بصياغة منظّمة (نوطة/جداول) من إنشائي، لا نسخ حرفي. ثنائية اللغة.
   ============================================================ */
window.LECTURE_DATA = {
  meta: {
    pageTitle: 'الإرقاء والخثار (Hemostasis & Thrombosis) — تغطية كاملة — البورد الجراحي',
    brand: 'M Y · E X A M S',
    title: 'الإرقاء والخثار — تغطية كاملة',
    subtitle: 'Hemostasis & Thrombosis · Sabiston فصل 100 · (مجال الإرقاء ونقل الدم)',
    metaItems: [
      { icon: '🩸', text: 'فصل 100 — كامل' },
      { icon: '📊', text: 'كل الأقسام والجداول (100.1–100.7)' },
      { icon: '🌐', text: 'إنكليزي ↔ عربي' }
    ],
    footer: {
      brand: 'M Y · E X A M S',
      line1: 'منصة تحضير البورد الجراحي',
      line2: 'المصدر: Sabiston Textbook of Surgery, 22nd ed., Ch.100 — تغطية كاملة مُعاد صياغتها للأغراض التعليمية'
    }
  },

  tabs: [
    { id: 'overview',    icon: '⚙️', label: { en: 'Overview & Activation', ar: 'لمحة وتفعيل الإرقاء' } },
    { id: 'platelets',   icon: '🟣', label: { en: 'Platelets', ar: 'الصفيحات' } },
    { id: 'inhibitors',  icon: '🛑', label: { en: 'Inhibitors & Fibrinolysis', ar: 'المثبّطات والانحلال' } },
    { id: 'inherited',   icon: '🧬', label: { en: 'Inherited Bleeding', ar: 'نزف وراثي' } },
    { id: 'acquired',    icon: '🩹', label: { en: 'Acquired Bleeding', ar: 'نزف مكتسب' } },
    { id: 'diagnosis',   icon: '🧪', label: { en: 'Lab Evaluation & TEG', ar: 'المخابر وTEG' } },
    { id: 'management',  icon: '💉', label: { en: 'Hemostatic Mgmt', ar: 'التدبير الإرقائي' } },
    { id: 'drugs',       icon: '💊', label: { en: 'Anticoag / Antiplatelet', ar: 'مضادات التخثّر/الصفيحات' } },
    { id: 'vte',         icon: '🫀', label: { en: 'VTE & Arterial Thrombosis', ar: 'الخثار الوريدي/الشرياني' } },
    { id: 'thrombo-inh', icon: '🧬', label: { en: 'Inherited Thrombophilia', ar: 'أهبة خثرية وراثية' } },
    { id: 'thrombo-acq', icon: '⚠️', label: { en: 'Acquired Thrombophilia & HIT', ar: 'أهبة مكتسبة وHIT' } },
    { id: 'thrombo-mgmt',icon: '🛡️', label: { en: 'Assess & Manage Thrombosis', ar: 'تقييم وتدبير الخثار' } },
    { id: 'quiz',        icon: '📝', label: { en: 'Question Bank', ar: 'بنك الأسئلة' } }
  ],

  sections: [
    /* ===================== 1) لمحة وتفعيل الإرقاء ===================== */
    {
      id: 'overview',
      title: { en: 'Overview & Activation of Hemostasis', ar: 'لمحة عامة وتفعيل النظام الإرقائي' },
      intro: {
        en: 'Source: Sabiston 22e, Ch.100 — Overview of Hemostasis & Activation of the Hemostatic System.',
        ar: 'المصدر: Sabiston ط22، فصل 100 — لمحة عامة عن الإرقاء وتفعيل النظام الإرقائي.'
      },
      blocks: [
        {
          type: 'paragraph',
          html: {
            en: `After vascular injury, an intact hemostatic system limits hemorrhage. It depends on three players — <strong>coagulation enzymes, platelets, and endothelial cells</strong> — to build a clot, while <strong>coagulation inhibitors and fibrinolysis</strong> keep flow unobstructed once the clot has formed. Anything that upsets this finely tuned balance between clot formation and breakdown can cause <strong>hemorrhage, thrombosis, or both</strong>. In surgery, intra- and postoperative bleeding or thrombosis may stem from technical issues or from inherited/acquired hemostatic defects. This chapter reviews the classic "coagulation cascade," then the more accurate <strong>cell-based model</strong>, the common inherited and acquired bleeding/thrombotic disorders, the screening tests, and medical/surgical management.`,
            ar: `بعد الأذية الوعائية يحدّ النظام الإرقائي السليم من النزف، معتمداً على ثلاثة لاعبين — <strong>أنزيمات التخثّر، الصفيحات، والخلايا البطانية</strong> — لبناء الخثرة، بينما تُبقي <strong>مثبّطات التخثّر وانحلال الفيبرين</strong> الجريان غير معاق بعد تشكّلها. وأي خلل في هذا التوازن الدقيق بين تشكّل الخثرة وتفكّكها قد يسبّب <strong>نزفاً أو خثاراً أو كليهما</strong>. وفي الجراحة قد ينجم النزف أو الخثار حول العملية عن مشاكل تقنية أو عن عيوب إرقائية وراثية/مكتسبة. يستعرض هذا الفصل «سلسلة التخثّر» الكلاسيكية، ثم <strong>النموذج المعتمد على الخلية</strong> الأدق، فالاضطرابات النزفية/الخثرية الوراثية والمكتسبة الشائعة، وأدوات الفرز، والتدبير الطبي/الجراحي.`
          }
        },
        {
          type: 'card', hy: '★ النموذج الكلاسيكي للسلسلة (مفيد مخبرياً)',
          title: { en: 'Classic coagulation cascade', ar: 'سلسلة التخثّر الكلاسيكية' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: '<strong>Extrinsic pathway:</strong> endothelial damage exposes plasma to <strong>tissue factor (TF)</strong> — a subendothelial transmembrane glycoprotein abundant in adventitia (fibroblasts, vascular smooth muscle cells/VSMC). TF activates <strong>FVII → TF:FVIIa complex</strong>.', ar: '<strong>المسلك الخارجي:</strong> الأذية البطانية تعرّض البلازما لـ<strong>العامل النسيجي (TF)</strong> — بروتين سكري عبر-غشائي تحت بطاني وفير في البرانية (أرومات ليفية، عضلات ملساء وعائية/VSMC). الـTF يفعّل <strong>FVII → معقّد TF:FVIIa</strong>.' },
              { en: '<strong>Intrinsic pathway:</strong> first described when plasma clotting factors were activated by artificial surfaces in vitro; activated factors then activate downstream factors by limited proteolysis in a stepwise amplifying cascade.', ar: '<strong>المسلك الداخلي:</strong> وُصف أولاً حين فُعّلت عوامل تخثّر البلازما بأسطح صناعية مخبرياً؛ ثم تفعّل العوامل المُفعَّلة العواملَ التالية ببروتيوليز محدود ضمن سلسلة تضخيمية متدرّجة.' },
              { en: 'Both pathways converge on the <strong>final common pathway</strong> by activating <strong>factor X (FX)</strong>, generating the terminal protease <strong>thrombin (FIIa)</strong> and a cross-linked fibrin clot.', ar: 'يلتقي المسلكان عند <strong>المسلك المشترك النهائي</strong> بتفعيل <strong>العامل X (FX)</strong>، فيتولّد الإنزيم النهائي <strong>الثرومبين (FIIa)</strong> وخثرة فيبرين متشابكة.' },
              { en: 'This model still explains abnormal <strong>PT</strong> (extrinsic) and <strong>PTT</strong> (intrinsic) clinically — but in vivo the two "distinct" pathways actually work as a <strong>single integrated pathway</strong>.', ar: 'لا يزال هذا النموذج يفسّر سريرياً شذوذ <strong>PT</strong> (الخارجي) و<strong>PTT</strong> (الداخلي) — لكن داخل الجسم يعمل المسلكان «المنفصلان» فعلياً كـ<strong>مسلك واحد متكامل</strong>.' }
            ]}
          ]
        },
        {
          type: 'card', highlight: true, hy: '★★ النموذج المعتمد على الخلية (المقبول حالياً)',
          title: { en: 'Cell-based model — 3 phases', ar: 'النموذج المعتمد على الخلية — ٣ أطوار' },
          blocks: [
            { type: 'paragraph', html: {
              en: `The accepted model stresses <strong>overlapping</strong> interactions of coagulation proteins with cell membranes, in three phases: <strong>initiation, amplification, propagation.</strong>`,
              ar: `يؤكّد النموذج المقبول على تفاعلات <strong>متداخلة</strong> بين بروتينات التخثّر وأغشية الخلايا، في ثلاثة أطوار: <strong>البدء، التضخيم، الانتشار.</strong>`
            }},
            { type: 'table',
              caption: { en: 'The three overlapping phases', ar: 'الأطوار الثلاثة المتداخلة' },
              headers: [ { en: 'Phase', ar: 'الطور' }, { en: 'Key events', ar: 'الأحداث الرئيسية' } ],
              rows: [
                [ { en: 'Initiation', ar: 'البدء' }, { en: 'Injury exposes subendothelial TF to plasma FVII → <strong>TF:FVIIa (extrinsic tenase)</strong> on TF-bearing cells (fibroblast/VSMC). It activates FX and FIX. FXa + FVa on negatively-charged membranes (with Ca²⁺) form the <strong>prothrombinase complex</strong> → trace thrombin (the "thrombin spark"). FIX exists in dynamic equilibrium bound to type IV collagen and in plasma.', ar: 'الأذية تعرّض TF تحت البطاني لـ FVII البلازمي → <strong>TF:FVIIa (معقّد التيناز الخارجي — مُفعِّل العامل X)</strong> على الخلايا الحاملة لـ TF. يفعّل FX وFIX. ثم FXa + FVa على أغشية سالبة الشحنة (مع Ca²⁺) يشكّلان <strong>معقّد البروثرومبيناز</strong> → أثر ثرومبين («شرارة الثرومبين»). وFIX بتوازن ديناميكي مرتبط بكولاجين النوع IV وفي البلازما.' } ],
                [ { en: 'Amplification', ar: 'التضخيم' }, { en: 'Platelets aggregate/activate at the injury (binding endothelial vWF & subendothelial collagen via GPIb and GPIa/IIa or GPVI). Activation makes the platelet outer membrane <strong>net negatively charged</strong> — a platform for enzyme complexes. The thrombin spark catalyzes activation of <strong>FV, FVIII, FIX, FXI</strong>; FXIIa→FXIa→FIXa drives the contact pathway (FXII, prekallikrein, HMW kininogen). FIXa + FVIIIa form the <strong>intrinsic tenase complex</strong>.', ar: 'الصفيحات تتكدّس/تتفعّل عند الأذية (ترتبط بـ vWF البطاني وكولاجين تحت بطاني عبر GPIb وGPIa/IIa أو GPVI). والتفعيل يجعل غشاءها الخارجي <strong>سالب الشحنة صافياً</strong> — منصةً لمعقّدات الأنزيمات. وشرارة الثرومبين تحفّز تفعيل <strong>FV وFVIII وFIX وFXI</strong>؛ وFXIIa→FXIa→FIXa يقود مسلك التماس (FXII، بريكاليكرين، كينينوجين عالي الوزن). وFIXa + FVIIIa يشكّلان <strong>معقّد التيناز الداخلي</strong>.' } ],
                [ { en: 'Propagation', ar: 'الانتشار' }, { en: 'Accumulated enzyme complexes (intrinsic tenase + prothrombinase) on the platelet surface drive <strong>large-scale thrombin generation</strong> (positive-feedback loop). Fibrinogen binds platelet <strong>GPIIb/IIIa</strong>, linking platelets for aggregation. Thrombin cleaves fibrinogen → insoluble fibrin and activates <strong>FXIII → FXIIIa</strong>, which covalently cross-links fibrin, giving the clot shape, strength, flexibility & stability.', ar: 'المعقّدات المتراكمة (التيناز الداخلي + البروثرومبيناز) على سطح الصفيحة تقود <strong>توليد ثرومبين واسع النطاق</strong> (حلقة تلقيم إيجابي). والفيبرينوجين يرتبط بـ<strong>GPIIb/IIIa</strong> الصفيحي رابطاً الصفيحات للتكدّس. والثرومبين يشطر الفيبرينوجين → فيبرين غير منحلّ ويفعّل <strong>FXIII → FXIIIa</strong> الذي يربط الفيبرين تشابكياً تكافؤياً، فيمنح الخثرة شكلاً وقوّة ومرونة وثباتاً.' } ]
              ]
            }
          ]
        }
      ]
    },

    /* ===================== 2) الصفيحات ===================== */
    {
      id: 'platelets',
      title: { en: 'Platelets', ar: 'الصفيحات' },
      intro: {
        en: 'Source: Sabiston 22e, Ch.100 — Platelets in hemostasis, thrombosis & inflammation.',
        ar: 'المصدر: Sabiston ط22، فصل 100 — الصفيحات في الإرقاء والخثار والالتهاب.'
      },
      blocks: [
        {
          type: 'list', style: 'fancy', hy: '★ خصائص الصفيحات',
          items: [
            { en: 'Small (<strong>2–4 µm</strong>), short-lived (<strong>8–10 days</strong>), <strong>anucleate</strong> cell fragments from the <strong>megakaryocyte</strong> lineage.', ar: 'شُدف خلوية صغيرة (<strong>2–4 ميكرومتر</strong>)، قصيرة العمر (<strong>8–10 أيام</strong>)، <strong>عديمة النواة</strong>، من سلالة <strong>الخلية النواءة (megakaryocyte)</strong>.' },
            { en: 'Surface coat of glycolipids/glycoproteins carries receptors for soluble & fixed ligands mediating <strong>adhesion, signaling, activation, spreading, aggregation</strong>.', ar: 'غلاف سطحي من غليكوليبيدات/غليكوبروتينات يحمل مستقبلات لربائط منحلّة وثابتة تتوسّط <strong>الالتصاق والإشارة والتفعيل والانتشار والتكدّس</strong>.' },
            { en: 'Multifaceted function comes from release of <strong>intracytoplasmic granules (alpha, dense, lysosomal)</strong> on activation — <strong>>300 proteins</strong> released depending on agonist & stimulation intensity.', ar: 'وظيفتها المتعدّدة تأتي من إطلاق <strong>حُبيبات هيولية (ألفا، كثيفة، حالّة)</strong> عند التفعيل — تُحرَّر <strong>>300 بروتين</strong> حسب المُنبّه وشدّته.' },
            { en: '<strong>Activators:</strong> thrombin, ADP, ATP, and prostanoids such as <strong>thromboxane A2</strong> (a vasoconstrictor). Once activated → shape change (negative surface), degranulation, aggregation, ↑sensitivity to other agonists.', ar: '<strong>المُفعِّلات:</strong> الثرومبين، ADP، ATP، والبروستانوئيدات مثل <strong>ثرومبوكسان A2</strong> (مُقبِّض وعائي). وبعد التفعيل → تغيّر شكل (سطح سالب)، تحبّب، تكدّس، ↑حساسية لمنبّهات أخرى.' }
          ]
        },
        {
          type: 'table', hy: '★★ ما تُطلِقه الصفيحات (دورها أوسع من الإرقاء الأولي)',
          caption: { en: 'Platelet-released factors', ar: 'العوامل التي تُطلِقها الصفيحات' },
          headers: [ { en: 'Category', ar: 'الفئة' }, { en: 'Examples', ar: 'الأمثلة' } ],
          rows: [
            [ { en: 'Platelet activators', ar: 'مُفعِّلات صفيحية' }, { en: 'Platelet-activating factor, thromboxane A2', ar: 'عامل تفعيل الصفيحات، ثرومبوكسان A2' } ],
            [ { en: 'Growth / angiogenic', ar: 'نمو/تولّد أوعية' }, { en: 'Growth & angiogenic factors', ar: 'عوامل نمو وتولّد أوعية' } ],
            [ { en: 'Coagulation factors', ar: 'عوامل تخثّر' }, { en: 'vWF, FV, FXIII, HMW kininogen, fibrinogen', ar: 'vWF، FV، FXIII، كينينوجين عالي الوزن، فيبرينوجين' } ],
            [ { en: 'Anticoagulant factors', ar: 'عوامل مضادة للتخثّر' }, { en: 'TF pathway inhibitor (TFPI), protein S', ar: 'مثبّط مسلك TF (TFPI)، بروتين S' } ],
            [ { en: 'Fibrinolytic', ar: 'حالّة للفيبرين' }, { en: 'Plasmin, plasminogen', ar: 'بلازمين، بلازمينوجين' } ],
            [ { en: 'Antifibrinolytic', ar: 'مضادة للانحلال' }, { en: 'α2-antiplasmin, thrombin-activatable fibrinolysis inhibitor (TAFI), PAI-1', ar: 'α2-أنتي بلازمين، مثبّط الانحلال المُفعَّل بالثرومبين (TAFI)، PAI-1' } ],
            [ { en: 'Other', ar: 'أخرى' }, { en: 'Cytokines/chemokines, adhesion molecules, ADP, ATP', ar: 'سيتوكينات/كيموكينات، جزيئات التصاق، ADP، ATP' } ]
          ]
        },
        {
          type: 'info-box', variant: 'success',
          html: {
            en: 'Bottom line: platelets are central not only to <strong>primary hemostasis</strong> but also to <strong>thrombosis and inflammation</strong>.',
            ar: 'الخلاصة: الصفيحات محورية ليس فقط في <strong>الإرقاء الأولي</strong> بل أيضاً في <strong>الخثار والالتهاب</strong>.'
          }
        }
      ]
    },

    /* ===================== 3) المثبّطات والانحلال ===================== */
    {
      id: 'inhibitors',
      title: { en: 'Endogenous Inhibitors & Fibrinolysis', ar: 'المثبّطات الذاتية وانحلال الفيبرين' },
      intro: {
        en: 'Source: Sabiston 22e, Ch.100 — Endogenous Inhibitors of the Hemostatic System.',
        ar: 'المصدر: Sabiston ط22، فصل 100 — المثبّطات الذاتية للنظام الإرقائي.'
      },
      blocks: [
        {
          type: 'table', hy: '★★ المثبّطات الثلاثة الكبرى',
          caption: { en: 'Major endogenous anticoagulants', ar: 'مضادات التخثّر الذاتية الكبرى' },
          headers: [ { en: 'Inhibitor', ar: 'المثبّط' }, { en: 'Mechanism', ar: 'الآلية' } ],
          rows: [
            [ { en: 'Tissue factor pathway inhibitor (TFPI)', ar: 'مثبّط مسلك العامل النسيجي (TFPI)' }, { en: 'A serine protease inhibitor bound to glycosaminoglycans on <strong>uninjured</strong> endothelium (also released by activated platelets). Inhibits <strong>TF:FVIIa</strong> and directly inhibits <strong>FXa</strong>, preventing excess clot up/downstream. Its anti-FXa activity is <strong>enhanced when it binds cofactor protein S</strong>.', ar: 'مثبّط سيرين بروتياز مرتبط بغليكوزأمينوغليكانات البطانة <strong>غير المؤذاة</strong> (ويُطلَق أيضاً من الصفيحات المُفعَّلة). يثبّط <strong>TF:FVIIa</strong> ويثبّط مباشرةً <strong>FXa</strong>، مانعاً فرط الخثرة. ونشاطه ضد FXa <strong>يتعزّز حين يرتبط بالعامل المساعد بروتين S</strong>.' } ],
            [ { en: 'Protein C + Protein S', ar: 'بروتين C + بروتين S' }, { en: 'Protein C is a serine protease activated when <strong>thrombin binds endothelial thrombomodulin</strong>. Activated protein C + protein S together <strong>inactivate FVa and FVIIIa</strong> (cofactors of the prothrombinase and intrinsic complexes). Protein S is a circulating & platelet-stored <strong>vitamin K–dependent</strong> protein.', ar: 'بروتين C سيرين بروتياز يُفعَّل حين <strong>يرتبط الثرومبين بالثرومبومودولين البطاني</strong>. وبروتين C المُفعَّل + بروتين S معاً <strong>يُعطّلان FVa وFVIIIa</strong> (عاملا البروثرومبيناز والمعقّد الداخلي). وبروتين S <strong>معتمِد على فيتامين K</strong>، دائر ومُخزَّن في الصفيحات.' } ],
            [ { en: 'Antithrombin (AT)', ar: 'مضاد الثرومبين (AT)' }, { en: 'A liver-made serpin. Two isoforms (α ~90–95% but lower heparin affinity; <strong>β isoform more important for anticoagulation</strong>). Activated by binding <strong>heparins / heparan sulfate / GAGs</strong> on endothelium → conformational change → <strong>irreversible</strong> binding of AT–thrombin and AT–FXa (also FIXa, XIa, XIIa, t-PA, urokinase, trypsin, plasmin, kallikrein to a lesser degree). Bound factors are <strong>renally excreted</strong>.', ar: 'سيربين كبدي المنشأ. نظيران (α ~90–95% لكن ألفة منخفضة للهيبارين؛ <strong>النظير β أهمّ لمضادّة التخثّر</strong>). يُفعَّل بالارتباط بـ<strong>الهيبارينات/هيباران سلفات/GAGs</strong> البطانية → تغيّر تشكّلي → ارتباط <strong>غير عكوس</strong> AT–ثرومبين وAT–FXa (وبدرجة أقل FIXa، XIa، XIIa، t-PA، يوروكيناز، تربسين، بلازمين، كاليكرين). والعوامل المرتبطة <strong>تُطرَح كلوياً</strong>.' } ]
          ]
        },
        {
          type: 'card', highlight: true, hy: '★★ نظام انحلال الفيبرين',
          title: { en: 'Fibrinolytic system', ar: 'نظام انحلال الفيبرين' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: 'The cornerstone for removing fibrin clots. <strong>Plasmin</strong> is the active protease, derived from circulating glycoprotein <strong>plasminogen</strong>.', ar: 'حجر الأساس لإزالة خثرات الفيبرين. <strong>البلازمين</strong> هو الإنزيم الفعّال، مشتق من البروتين السكري الدائر <strong>البلازمينوجين</strong>.' },
              { en: 'Plasminogen is activated to plasmin <strong>only as needed</strong> by <strong>t-PA</strong> or <strong>urokinase (u-PA)</strong>. Activation occurs when plasminogen binds fibrin, unfolding it and exposing cleavage sites to t-PA/u-PA.', ar: 'يُفعَّل البلازمينوجين إلى بلازمين <strong>عند الحاجة فقط</strong> بواسطة <strong>t-PA</strong> أو <strong>اليوروكيناز (u-PA)</strong>. ويحدث التفعيل حين يرتبط البلازمينوجين بالفيبرين، فينفتح وتنكشف مواقع الشطر لـ t-PA/u-PA.' },
              { en: 'Plasmin degrades <strong>FV and FVIII</strong> (disrupting prothrombinase & intrinsic tenase) and cleaves cross-linked fibrin → dissolves the clot. <strong>Excess plasmin → excessive bleeding.</strong>', ar: 'البلازمين يحلّل <strong>FV وFVIII</strong> (مُعطّلاً البروثرومبيناز والتيناز الداخلي) ويشطر الفيبرين المتشابك → يذيب الخثرة. و<strong>فرط البلازمين → نزف مفرط.</strong>' },
              { en: '<strong>Plasmin inhibitors (control):</strong> PAI-1, PAI-2, α2-antiplasmin, thrombin-activatable fibrinolysis inhibitor (TAFI), α2-macroglobulin, and C1 inhibitor.', ar: '<strong>مثبّطات البلازمين (الضبط):</strong> PAI-1، PAI-2، α2-أنتي بلازمين، مثبّط الانحلال المُفعَّل بالثرومبين (TAFI)، α2-ماكروغلوبولين، ومثبّط C1.' }
            ]}
          ]
        }
      ]
    },

    /* ===================== 4) النزف الوراثي ===================== */
    {
      id: 'inherited',
      title: { en: 'Inherited Bleeding Disorders', ar: 'اضطرابات النزف الوراثية' },
      intro: {
        en: 'Source: Sabiston 22e, Ch.100 — Inherited Disorders of Hemostasis (Table 100.1).',
        ar: 'المصدر: Sabiston ط22، فصل 100 — الاضطرابات الإرقائية الوراثية (جدول 100.1).'
      },
      blocks: [
        {
          type: 'card', highlight: true, hy: '★★ داء فون ويلبراند (vWD) — الأشيع وراثياً',
          title: { en: 'von Willebrand disease (types I–III)', ar: 'داء فون ويلبراند (الأنماط I–III)' },
          blocks: [
            { type: 'paragraph', html: {
              en: `<strong>Most common inherited hemostatic disorder</strong> (prevalence ~<strong>0.6–1.3%</strong>); autosomal inheritance. vWF has <strong>two hemostatic jobs</strong>: (1) activates platelets, and (2) <strong>binds & stabilizes FVIII</strong>, prolonging its half-life (thrombin later cleaves vWF–FVIII so FVIIIa can join the common pathway). Without vWF, less FVIII is available.`,
              ar: `<strong>أشيع اضطراب إرقائي وراثي</strong> (انتشار ~<strong>0.6–1.3%</strong>)؛ وراثة جسمية. ولـ vWF <strong>وظيفتان إرقائيتان</strong>: (1) يفعّل الصفيحات، و(2) <strong>يربط ويثبّت FVIII</strong> مُطيلاً عمره (ثم يشطر الثرومبين vWF–FVIII ليُسهم FVIIIa في المسلك المشترك). وبدون vWF يقلّ FVIII المتوفّر.`
            }},
            { type: 'table',
              caption: { en: 'vWD subtypes', ar: 'أنماط vWD الفرعية' },
              headers: [ { en: 'Type', ar: 'النمط' }, { en: 'Defect', ar: 'الخلل' }, { en: 'Notes', ar: 'ملاحظات' } ],
              rows: [
                [ 'I', { en: 'Quantitative ↓ of circulating vWF (otherwise functional)', ar: 'نقص كمّي لـ vWF الدائر (وظيفته سليمة)' }, { en: '<strong>~80% of cases</strong>; mildest; responds well to DDAVP', ar: '<strong>~80% من الحالات</strong>؛ الأخفّ؛ يستجيب جيداً لـ DDAVP' } ],
                [ 'II', { en: 'Dysfunctional vWF', ar: 'vWF مختلّ الوظيفة' }, { en: 'Subtypes differ by defect (↓platelet-binding, or loss of high-MW multimers)', ar: 'أنماط فرعية تختلف بالخلل (↓ربط الصفيحات، أو فقد المتماثرات عالية الوزن)' } ],
                [ 'III', { en: 'Complete absence of vWF', ar: 'غياب تامّ لـ vWF' }, { en: 'Rarest & most severe', ar: 'الأندر والأشدّ' } ]
              ]
            },
            { type: 'list', style: 'fancy', items: [
              { en: '<strong>Manifestations:</strong> ecchymosis, epistaxis, GI bleeding from <strong>angiodysplasia</strong>, menorrhagia, hematomas. Bleeding after surgery/dental work is very common — <strong>consider prophylaxis before procedures.</strong>', ar: '<strong>التظاهرات:</strong> كدمات، رعاف، نزف هضمي من <strong>خلل التنسّج الوعائي (angiodysplasia)</strong>، غزارة طمث، أورام دموية. والنزف بعد الجراحة/قلع الأسنان شائع جداً — <strong>فكّر بالوقاية قبل الإجراءات.</strong>' }
            ]}
          ]
        },
        {
          type: 'card', highlight: true, hy: '★★ الناعور (Hemophilia A/B/C)',
          title: { en: 'Hemophilia', ar: 'الناعور' },
          blocks: [
            { type: 'paragraph', html: {
              en: `A group of <strong>X-linked</strong> inherited factor deficiencies (HA & HB). 2019 meta-analysis: <strong>HA ~17.1/100,000 males, HB ~3.8/100,000 males.</strong> Severity tracks the patient's baseline factor level — from prolonged bleeding after minor injury/dental work to spontaneous hemorrhage into muscles, joints, or intracranially.`,
              ar: `مجموعة عوزات عوامل وراثية <strong>مرتبطة بالصبغي X</strong> (HA وHB). تحليل تلوي 2019: <strong>HA ~17.1/100,000 ذكر، HB ~3.8/100,000 ذكر.</strong> والشدّة تتبع مستوى العامل القاعدي — من نزف مطوّل بعد رضّ بسيط/قلع سنّ إلى نزف عفوي في العضلات أو المفاصل أو داخل القحف.`
            }},
            { type: 'table',
              caption: { en: 'Hemophilia types', ar: 'أنماط الناعور' },
              headers: [ { en: 'Type', ar: 'النمط' }, { en: 'Deficient factor', ar: 'العامل الناقص' }, { en: 'Inheritance', ar: 'الوراثة' } ],
              rows: [
                [ { en: 'Hemophilia A', ar: 'الناعور A' }, 'FVIII', { en: 'X-linked', ar: 'مرتبط بـ X' } ],
                [ { en: 'Hemophilia B', ar: 'الناعور B' }, 'FIX', { en: 'X-linked', ar: 'مرتبط بـ X' } ],
                [ { en: 'Hemophilia C', ar: 'الناعور C' }, { en: 'FXI', ar: 'FXI' }, { en: 'Autosomal recessive; rarer than A/B. (Note: Sabiston Table 100.1 lists "FXIII" by a typo — the correct deficient factor is FXI.)', ar: 'جسمي متنحٍّ؛ أندر من A/B. (هامش: جدول Sabiston 100.1 يكتب «FXIII» سهواً؛ والصواب أنّ العامل الناقص هو FXI.)' } ]
              ]
            },
            { type: 'list', style: 'fancy', items: [
              { en: 'Diagnosed/monitored with coagulation tests (e.g., <strong>PT</strong>) and <strong>mixing studies</strong> (does normal plasma correct the prolonged time?).', ar: 'يُشخَّص ويُراقَب بفحوص التخثّر (مثل <strong>PT</strong>) و<strong>دراسات المزج (mixing studies)</strong> (هل تصحّح البلازما الطبيعية الزمن المطوّل؟).' },
              { en: 'Factor-replacement may trigger <strong>neutralizing antibodies (inhibitors)</strong> that reduce efficacy; further testing quantifies anti-FVIII/anti-FIX levels and their functional effect to guide therapy.', ar: 'قد يثير تعويض العامل <strong>أضداداً معدِّلة (مثبّطات)</strong> تقلّل الفعالية؛ وفحوص إضافية تُعاير مستويات أضداد FVIII/FIX وأثرها الوظيفي لتوجيه العلاج.' }
            ]}
          ]
        },
        {
          type: 'info-box', variant: 'warning', hy: '★ الناعور A المكتسب (AHA)',
          html: {
            en: '<strong>Acquired hemophilia A (AHA)</strong> is an <strong>autoimmune</strong> disease (mainly in the elderly) from spontaneous <strong>neutralizing anti-FVIII antibodies</strong> — <strong>high mortality risk</strong>. May follow malignancy, autoimmune disease, or infection. Human FVIII is ineffective, so use <strong>porcine or recombinant FVIII</strong>; <strong>emicizumab</strong> is hypothesized to help (more trials needed).',
            ar: '<strong>الناعور A المكتسب (AHA)</strong> داء <strong>مناعي ذاتي</strong> (غالباً المسنّون) من <strong>أضداد عفوية معدِّلة ضد FVIII</strong> — <strong>خطر وفاة مرتفع</strong>. قد يتلو خباثة أو مرضاً مناعياً ذاتياً أو إنتاناً. وFVIII البشري غير فعّال، فيُستخدم <strong>FVIII خنزيري أو مأشوب</strong>؛ ويُفترَض أن <strong>إيميسيزوماب (emicizumab)</strong> يفيد (تلزم تجارب أكثر).'
          }
        }
      ]
    },

    /* ===================== 5) النزف المكتسب ===================== */
    {
      id: 'acquired',
      title: { en: 'Acquired Bleeding Disorders', ar: 'اضطرابات النزف المكتسبة' },
      intro: {
        en: 'Source: Sabiston 22e, Ch.100 — Acquired Disorders of Hemostasis (Table 100.1).',
        ar: 'المصدر: Sabiston ط22، فصل 100 — الاضطرابات الإرقائية المكتسبة (جدول 100.1).'
      },
      blocks: [
        {
          type: 'card', hy: '★ اعتلال التخثّر الرضّي (TIC)',
          title: { en: 'Trauma-induced coagulopathy (TIC)', ar: 'اعتلال التخثّر المُحدَث بالرضّ (TIC)' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: 'Multifactorial: hypovolemia, metabolic derangements, liver dysfunction, hypothermia. Hemorrhage after trauma is a leading cause of death worldwide.', ar: 'متعدّد العوامل: نقص حجم، اضطرابات استقلابية، خلل كبدي، انخفاض حرارة. والنزف بعد الرضّ سبب رئيسي للوفاة عالمياً.' },
              { en: '<strong>Early phase:</strong> diffuse endothelial trauma → altered thrombin production, factor loss from hemorrhage, <strong>hyperfibrinolysis</strong>. Protein C system activation ↓FV & FVIII and ↑fibrinolysis (inhibits PAI-1).', ar: '<strong>الطور الباكر:</strong> رضّ بطاني منتشر → اضطراب إنتاج الثرومبين، فقد العوامل بالنزف، <strong>فرط انحلال فيبرين</strong>. وتفعيل نظام بروتين C يُنقص FV وFVIII ويزيد الانحلال (يثبّط PAI-1).' },
              { en: '<strong>Platelet exhaustion:</strong> platelet count may be normal but function is impaired → failed primary hemostasis. Resuscitation/transfusion can <strong>worsen</strong> it (dilution of factors; ↓Ca²⁺ from citrate-containing products).', ar: '<strong>إنهاك الصفيحات (platelet exhaustion):</strong> قد يكون التعداد طبيعياً لكن الوظيفة مختلّة → فشل الإرقاء الأولي. والإنعاش/النقل قد <strong>يفاقمه</strong> (تمديد العوامل؛ ↓Ca²⁺ من منتجات تحوي سترات).' },
              { en: 'Later, the patient shifts toward a <strong>hypercoagulable, consumptive (DIC-like) state</strong>. <strong>Early thromboprophylaxis</strong> is begun in the late phase once hemostasis & support are established. Management: <strong>1:1:1 transfusion + electrolyte repletion + stabilize injuries.</strong>', ar: 'لاحقاً يتحوّل المريض نحو حالة <strong>فرط تخثّر استهلاكية (شبيهة بـ DIC)</strong>. وتُبدأ <strong>الوقاية الخثرية الباكرة</strong> في الطور المتأخر بعد تأمين الإرقاء والدعم. التدبير: <strong>نقل 1:1:1 + تعويض كهارل + تثبيت الإصابات.</strong>' }
            ]}
          ]
        },
        {
          type: 'card', highlight: true, hy: '★★ التخثّر المنتشر داخل الأوعية (DIC)',
          title: { en: 'Disseminated intravascular coagulation (DIC)', ar: 'التخثّر المنتشر داخل الأوعية (DIC)' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: 'Systemic disorder of <strong>both coagulation and fibrinolysis</strong>; high morbidity/mortality (<strong>31–86%</strong>). Most common cause = <strong>infection</strong>; others: malignancy, severe traumatic bleeding, obstetric causes (<strong>placental abruption, amniotic fluid embolism</strong>).', ar: 'اضطراب جهازي في <strong>التخثّر والانحلال معاً</strong>؛ مراضة/وفيات عالية (<strong>31–86%</strong>). السبب الأشيع = <strong>الإنتان</strong>؛ وأخرى: خباثة، نزف رضّي شديد، أسباب توليدية (<strong>انفصال مشيمة، انصمام سائل سلوي</strong>).' },
              { en: '<strong>Early phase:</strong> ↑TF expression → ↑prothrombin/thrombin activation; impaired natural anticoagulants (TFPI, AT, protein C); ↑<strong>PAI-1</strong> (the main fibrinolysis inhibitor) → a prothrombotic state with poorly regulated platelet activation & fibrin formation.', ar: '<strong>الطور الباكر:</strong> ↑تعبير TF → ↑تفعيل البروثرومبين/الثرومبين؛ وضعف مضادات التخثّر الطبيعية (TFPI، AT، بروتين C)؛ و↑<strong>PAI-1</strong> (المثبّط الرئيسي للانحلال) → حالة مُخثِّرة بتفعيل صفيحات وتشكّل فيبرين سيّئ الضبط.' },
              { en: '<strong>Later "consumptive coagulopathy":</strong> the liver cannot replace consumed factors → patient faces <strong>both bleeding and thrombosis</strong>. Defining feature = <strong>"loss of localized activation of coagulation"</strong> → microvascular microthrombi → organ failure; plus mucosal bleeding, petechiae, purpura (thrombocytopenia).', ar: '<strong>«اعتلال التخثّر الاستهلاكي» لاحقاً:</strong> يعجز الكبد عن تعويض العوامل المستهلَكة → يواجه المريض <strong>النزف والخثار معاً</strong>. والسمة المميِّزة = <strong>«فقد التفعيل الموضعي للتخثّر»</strong> → خثرات مجهرية وعائية → فشل أعضاء؛ مع نزف مخاطي، نمشات، فرفرية (نقص صفيحات).' },
              { en: '<strong>Labs:</strong> thrombocytopenia, prolonged coagulation times, ↑fibrin degradation products (<strong>D-dimer</strong>). Scoring systems exist but predictive value not yet validated. Several <strong>candidate biomarkers are under active study for earlier detection</strong> — namely <strong>antithrombin, protein C, D-dimer, PAI-1, and vWF</strong> — but none is yet established for routine diagnosis. <strong>Management = treat the underlying cause</strong> (obstetric resolves in hours; sepsis-DIC often persists). Factor/platelet transfusion may help but can <strong>worsen thrombotic burden</strong> in the later phase.', ar: '<strong>المخابر:</strong> نقص صفيحات، زمن تخثّر مطوّل، ↑نواتج تحلّل الفيبرين (<strong>D-dimer</strong>). أنظمة تسجيل موجودة لكن قيمتها التنبّؤية غير مُثبَتة بعد. وثمّة <strong>واسمات حيوية مرشّحة قيد دراسة نشطة لكشف أبكر</strong> — وهي <strong>مضاد الثرومبين، بروتين C، D-dimer، PAI-1، وvWF</strong> — لكن لا أحد منها مُعتمَد بعد للتشخيص الروتيني. <strong>التدبير = علاج السبب</strong> (التوليدي يزول بساعات؛ DIC الإنتاني غالباً يستمرّ). ونقل العوامل/الصفيحات قد يفيد لكنه قد <strong>يفاقم العبء الخثري</strong> في الطور المتأخر.' }
            ]}
          ]
        },
        {
          type: 'card', hy: '★ الخلل الكبدي (توازن دقيق)',
          title: { en: 'Liver dysfunction', ar: 'الخلل الكبدي' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: 'Classically hypocoagulable (↓synthesis of platelets & factors) — but also a <strong>hypercoagulable component</strong>: diffuse endothelial damage ↑<strong>vWF & FVIII</strong>, and the liver makes less of the disintegrin/metalloproteinase (ADAMTS) that breaks down vWF → more prothrombotic.', ar: 'كلاسيكياً ناقص التخثّر (↓تصنيع الصفيحات والعوامل) — لكنه أيضاً ذو <strong>مكوّن فرط تخثّري</strong>: أذية بطانية منتشرة ↑<strong>vWF وFVIII</strong>، والكبد يصنع أقلّ من المعدِن-بروتيناز (ADAMTS) الذي يفكّك vWF → أكثر تخثّراً.' },
              { en: 'Fibrinolysis is ↑ too (↓FXIII synthesis; ↓hepatic clearance of t-PA). Net: patient balances between hypo- and hyper-coagulable. End-stage liver disease → higher risk of <strong>DVT, portal vein thrombosis, PE</strong> AND excess bleeding.', ar: 'والانحلال ↑أيضاً (↓تصنيع FXIII؛ ↓تصفية كبدية لـ t-PA). المحصّلة: المريض متوازن بين نقص وفرط التخثّر. والداء الكبدي النهائي → خطر أعلى لـ<strong>DVT وخثار الوريد البابي وPE</strong> وكذلك نزف مفرط.' },
              { en: '<strong>Standard labs (PT/INR, platelets) often abnormal but unreliable.</strong> AGA guidance: INR-based transfusion protocols are <strong>not evidence-supported</strong> in cirrhotics (excess transfusion ↑portal pressure & overload). <strong>TEG-guided</strong> management reduced platelet/FFP transfusion without more bleeding → TEG gives a better global picture.', ar: '<strong>المخابر القياسية (PT/INR، الصفيحات) غالباً شاذة لكن غير موثوقة.</strong> وتوجيه AGA: بروتوكولات النقل المعتمدة على INR <strong>غير مدعومة بالأدلّة</strong> في التشمّع (النقل الزائد ↑الضغط البابي والحمل). و<strong>التدبير الموجَّه بـ TEG</strong> قلّل نقل الصفيحات/FFP دون زيادة نزف → TEG يعطي صورة شاملة أفضل.' }
            ]}
          ]
        },
        {
          type: 'compare-grid',
          cards: [
            { variant: 'warning', title: { en: 'Vitamin K deficiency', ar: 'عوز فيتامين K' },
              blocks: [{ type: 'list', style: 'fancy', items: [
                { en: 'Fat-soluble. <strong>K1</strong> in leafy greens; <strong>K2</strong> in fish/chicken/dairy & made by distal small-bowel/colon flora (longer half-life, greater effect).', ar: 'ذوّاب بالدهن. <strong>K1</strong> في الورقيات الخضراء؛ <strong>K2</strong> في السمك/الدجاج/الألبان وتصنعه جراثيم الأمعاء الدقيقة البعيدة/القولون (عمر أطول، أثر أكبر).' },
                { en: 'Cofactor for <strong>γ-glutamyl carboxylase</strong>, which carboxylates Ca-dependent proteins: activates <strong>FII, FVII, FIX, FX + proteins C & S</strong>.', ar: 'عامل مساعد لـ<strong>γ-غلوتاميل كربوكسيلاز</strong> الذي يكربكسل بروتينات معتمِدة على الكالسيوم: يفعّل <strong>FII، FVII، FIX، FX + بروتيني C وS</strong>.' },
                { en: 'Causes: poor intake, small-bowel malabsorption, loss of storage in liver disease. <strong>Before surgery</strong> with deficiency + prolonged PT/INR → oral/parenteral vitamin K; for <strong>acute bleeding → PCC</strong>.', ar: 'الأسباب: قلة وارد، سوء امتصاص معوي، فقد المخازن في الداء الكبدي. <strong>قبل الجراحة</strong> مع عوز + PT/INR مطوّل → فيتامين K فموي/حقني؛ وللـ<strong>نزف الحاد → PCC</strong>.' },
                { en: '<strong>Neonatal:</strong> low placental transfer, low gut absorption, low breast-milk K → AAP recommends <strong>IM vitamin K for all newborns</strong> (redose for late-onset VK-deficiency bleeding).', ar: '<strong>الوليدي:</strong> انتقال مشيمي ضعيف، امتصاص معوي ضعيف، K منخفض بحليب الأم → توصي AAP بـ<strong>فيتامين K عضلياً لكل المواليد</strong> (جرعة إضافية لنزف عوز VK متأخر البدء).' }
              ]}]
            },
            { variant: 'warning', title: { en: 'Uremia (ESRD)', ar: 'البولينا (الداء الكلوي النهائي)' },
              blocks: [{ type: 'list', style: 'fancy', items: [
                { en: 'Higher bleeding tendency from anemia of chronic disease (↓blood/factors) <strong>plus uremic platelet dysfunction</strong>.', ar: 'ميل نزفي أعلى من فقر دم المرض المزمن (↓دم/عوامل) <strong>إضافةً إلى خلل وظيفة الصفيحات البوليني</strong>.' },
                { en: 'Mechanisms: deficient cytoskeletal proteins (↓motility/adhesion); <strong>↓GPIb</strong> levels (impairs vWF binding) and <strong>diminished GPIIb/IIIa binding activity</strong> to fibrinogen (number normal). Circulating uremic toxins contribute.', ar: 'الآليات: نقص بروتينات الهيكل الخلوي (↓حركة/التصاق)؛ <strong>↓GPIb</strong> (يعيق ربط vWF) و<strong>ضعف نشاط ربط GPIIb/IIIa</strong> بالفيبرينوجين (العدد طبيعي). وتُسهم ذيفانات بولينية دائرة.' },
                { en: 'GPIIb/IIIa impairment is <strong>reversible with dialysis</strong>; hemodialysis doesn\'t fully correct dysfunction but helps. <strong>Time dialysis</strong> before surgery; adjuncts <strong>cryoprecipitate or DDAVP</strong> temporarily ↑vWF/FVIII/fibrinogen.', ar: 'خلل GPIIb/IIIa <strong>عكوس بالديال</strong>؛ والتحال الدموي لا يصحّح الخلل تماماً لكنه يفيد. <strong>وقّت الديال</strong> قبل الجراحة؛ ومُعينات <strong>الراسب القري أو DDAVP</strong> ترفع مؤقتاً vWF/FVIII/الفيبرينوجين.' }
              ]}]
            }
          ]
        },
        {
          type: 'info-box', variant: 'danger', hy: '★ اعتلال الثرومبين البقري (مناعي)',
          html: {
            en: '<strong>Bovine thrombin–induced coagulopathy</strong> (immune-mediated): topical bovine thrombin (used in cardiac/neuro/pediatric surgery) carries traces of <strong>bovine FV</strong>. On re-exposure, anti-bovine-FV antibodies form and <strong>cross-react with human FV</strong> → destroy the patient\'s FV → bleeding. <strong>Multiple exposures ↑ risk.</strong> Suspect in <strong>persistent postoperative bleeding unresponsive to reexploration/products/factors</strong>. Manage with <strong>plasmapheresis or platelet transfusion</strong> (platelet-derived FV is protected from the antibody, unlike FFP-derived FV); avoid bovine thrombin in future.',
            ar: '<strong>اعتلال التخثّر بالثرومبين البقري</strong> (مناعي المنشأ): الثرومبين البقري الموضعي (يُستخدم في جراحة القلب/الأعصاب/الأطفال) يحوي أثاراً من <strong>FV البقري</strong>. وعند إعادة التعرّض تتشكّل أضداد لـ FV البقري <strong>تتفاعل تصالُبياً مع FV البشري</strong> → تدمّر FV لدى المريض → نزف. <strong>التعرّضات المتعدّدة ↑الخطر.</strong> اشتبه به في <strong>نزف تالٍ للعمل مستمرّ لا يستجيب لإعادة الاستكشاف/المنتجات/العوامل</strong>. والتدبير بـ<strong>فصادة بلازما أو نقل صفيحات</strong> (FV الصفيحي محميّ من الأضداد بخلاف FV من FFP)؛ وتجنّب الثرومبين البقري مستقبلاً.'
          }
        }
      ]
    },

    /* ===================== 6) المخابر وTEG ===================== */
    {
      id: 'diagnosis',
      title: { en: 'Laboratory Evaluation & Viscoelastic Testing', ar: 'التقييم المخبري والاختبارات اللزجة المرنة' },
      intro: {
        en: 'Source: Sabiston 22e, Ch.100 — Diagnosis / Testing & ROTEM/TEG.',
        ar: 'المصدر: Sabiston ط22، فصل 100 — التشخيص/الفحوص وROTEM/TEG.'
      },
      blocks: [
        {
          type: 'table', hy: '★★ الفحوص الأساسية',
          caption: { en: 'Core coagulation tests', ar: 'فحوص التخثّر الأساسية' },
          headers: [ { en: 'Test', ar: 'الفحص' }, { en: 'What it assesses / use', ar: 'ما يقيّمه / استخدامه' } ],
          rows: [
            [ { en: 'PT (prothrombin time)', ar: 'PT (زمن البروثرومبين)' }, { en: '<strong>Extrinsic + common</strong> pathway. Monitors <strong>vitamin K antagonists (warfarin)</strong> — measures vitamin K–dependent factors <strong>II, VII, IX, X</strong>.', ar: 'المسلك <strong>الخارجي + المشترك</strong>. يراقب <strong>مضادات فيتامين K (الوارفارين)</strong> — يقيس العوامل المعتمِدة على فيتامين K <strong>II، VII، IX، X</strong>.' } ],
            [ { en: 'PTT (partial thromboplastin time)', ar: 'PTT (زمن الثرومبوبلاستين الجزئي)' }, { en: '<strong>Intrinsic + common</strong> pathway. Tests inherited disorders (hemophilia — includes <strong>FVIII & FIX</strong>); monitors/titrates <strong>unfractionated heparin</strong> infusions (UFH inhibits prothrombin & FX).', ar: 'المسلك <strong>الداخلي + المشترك</strong>. يفحص الاضطرابات الوراثية (الناعور — يشمل <strong>FVIII وFIX</strong>)؛ ويراقب/يعيّر تسريب <strong>الهيبارين غير المجزّأ</strong> (يثبّط البروثرومبين وFX).' } ],
            [ { en: 'INR', ar: 'INR' }, { en: 'Calculated from PT; standardizes <strong>vitamin K–antagonist monitoring</strong>.', ar: 'يُحسَب من PT؛ يوحّد <strong>مراقبة مضاد فيتامين K</strong>.' } ],
            [ { en: 'Thrombin time', ar: 'زمن الثرومبين' }, { en: 'Part of initial assessment of coagulation status.', ar: 'جزء من التقييم الأولي لحالة التخثّر.' } ],
            [ { en: 'ACT (activated clotting time)', ar: 'ACT (زمن التخثّر المُفعَّل)' }, { en: '<strong>Point-of-care</strong>; titrates anticoagulant dose during <strong>vascular surgery / cardiopulmonary bypass</strong>.', ar: '<strong>عند السرير</strong>؛ يعيّر جرعة مضاد التخثّر أثناء <strong>الجراحة الوعائية / المجازة القلبية الرئوية</strong>.' } ]
          ]
        },
        {
          type: 'list', style: 'fancy', hy: '★ فحوص مكمّلة',
          items: [
            { en: '<strong>CBC / platelet count:</strong> detects thrombocytopenia. Beware <strong>pseudothrombocytopenia</strong> — platelet clumping in vitro from <strong>EDTA</strong> or cold agglutinins gives a falsely low count; re-test with a different anticoagulant or temperature.', ar: '<strong>تعداد الدم/الصفيحات:</strong> يكشف نقص الصفيحات. واحذر <strong>نقص الصفيحات الكاذب</strong> — تكتّل الصفيحات مخبرياً من <strong>EDTA</strong> أو الراصّات الباردة يعطي تعداداً منخفضاً كاذباً؛ أعِد الفحص بمضاد تخثّر أو حرارة مختلفة.' },
            { en: '<strong>Fibrinogen:</strong> measured directly from plasma; its <strong>function</strong> assessed by viscoelastic testing (e.g., ROTEM). Plasmin breaks the clot into fibrin degradation products of varying size.', ar: '<strong>الفيبرينوجين:</strong> يُقاس مباشرةً من البلازما؛ ووظيفته تُقيَّم بالاختبارات اللزجة المرنة (مثل ROTEM). والبلازمين يفكّك الخثرة إلى نواتج تحلّل فيبرين متفاوتة الحجم.' },
            { en: '<strong>D-dimer:</strong> a fibrin degradation product (two "D domains" joined by a central "E domain"); measured by immunoassay. Especially useful in <strong>consumptive disease (DIC)</strong>.', ar: '<strong>D-dimer:</strong> ناتج تحلّل فيبرين (مجالان "D" يربطهما مجال "E" مركزي)؛ يُقاس بالمقايسة المناعية. ومفيد خاصةً في <strong>الداء الاستهلاكي (DIC)</strong>.' }
          ]
        },
        {
          type: 'card', hy: '★ فحوص داء فون ويلبراند',
          title: { en: 'vWD-specific assays', ar: 'مقايسات نوعية لـ vWD' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: '<strong>vWF antigen level</strong>, <strong>vWF–ristocetin assay</strong>, and <strong>FVIII activity</strong>. Low vWF suggests type I or III.', ar: '<strong>مستوى مستضدّ vWF</strong>، و<strong>مقايسة vWF–ريستوسيتين</strong>، و<strong>فعالية FVIII</strong>. وانخفاض vWF يوحي بالنمط I أو III.' },
              { en: 'Distinguish I vs III by <strong>extremely low vWF antigen (<5 IU/dL)</strong> or by <strong>vWF propeptide</strong>: type I = normal/slightly ↓ propeptide; type III = absent/markedly ↓ propeptide.', ar: 'ميّز I عن III بـ<strong>مستضدّ vWF شديد الانخفاض (<5 وحدة/دل)</strong> أو بـ<strong>بروببتيد vWF</strong>: النمط I = بروببتيد طبيعي/منخفض قليلاً؛ النمط III = غائب/منخفض بوضوح.' },
              { en: 'The <strong>ristocetin</strong> assay evaluates platelet-binding activity of vWF (ristocetin triggers platelet aggregation via vWF) → <strong>decreased aggregation in vWD</strong>. FVIII activity is also <strong>decreased</strong> (vWF is its carrier).', ar: 'مقايسة <strong>الريستوسيتين</strong> تقيّم نشاط ربط vWF بالصفيحات (الريستوسيتين يحرّض تكدّس الصفيحات عبر vWF) → <strong>تكدّس منخفض في vWD</strong>. وفعالية FVIII أيضاً <strong>منخفضة</strong> (vWF حامله).' }
            ]}
          ]
        },
        {
          type: 'card', highlight: true, hy: '★★ TEG / ROTEM',
          title: { en: 'Thromboelastography (TEG) & ROTEM', ar: 'تخطيط مرونة الخثرة (TEG) وROTEM' },
          blocks: [
            { type: 'paragraph', html: {
              en: `A <strong>whole-blood</strong> assay covering all phases of hemostasis (aggregation, clot strengthening, fibrinolysis). Sample + buffered Na-citrate goes into a cup with a central pin; the cup oscillates and pin movement (blood viscosity) is recorded. A <strong>"rapid TEG"</strong> adds TF for results in <strong>~15 min</strong> — useful acutely. <strong>ROTEM</strong> is similar but the <strong>cup is fixed and the pin oscillates</strong>; values are <strong>not interchangeable</strong> with TEG; reagents can isolate intrinsic/extrinsic pathways. TEG is used more than ROTEM in North-American trauma centers (availability).`,
              ar: `مقايسة <strong>دم كامل</strong> تغطّي كل أطوار الإرقاء (تكدّس، تقوية خثرة، انحلال). العيّنة + سترات صوديوم مُوقّاة في كأس بداخله دبّوس مركزي؛ يتذبذب الكأس ويُسجَّل حركة الدبّوس (لزوجة الدم). و<strong>«TEG السريع»</strong> يضيف TF لنتائج خلال <strong>~15 دقيقة</strong> — مفيد إسعافياً. و<strong>ROTEM</strong> مشابه لكن <strong>الكأس ثابت والدبّوس يتذبذب</strong>؛ والقيم <strong>غير متبادلة</strong> مع TEG؛ وكواشف تعزل المسلك الداخلي/الخارجي. وTEG أكثر استخداماً من ROTEM في مراكز الرضوح بأمريكا الشمالية (التوفّر).`
            }},
            { type: 'table',
              caption: { en: 'TEG variables → action', ar: 'متغيّرات TEG → الإجراء' },
              headers: [ { en: 'Variable', ar: 'المتغيّر' }, { en: 'Reflects', ar: 'يعكس' }, { en: 'Abnormal → give', ar: 'الشذوذ → أعطِ' } ],
              rows: [
                [ { en: 'R time (reaction)', ar: 'زمن R (التفاعل)' }, { en: 'Time to clot onset; coagulation-factor activity & thrombin formation (secondary hemostasis)', ar: 'زمن بدء الخثرة؛ فعالية عوامل التخثّر وتكوّن الثرومبين (إرقاء ثانوي)' }, { en: 'Prolonged → <strong>FFP</strong>', ar: 'مطوّل → <strong>FFP</strong>' } ],
                [ { en: 'K time (kinetic) & α-angle', ar: 'زمن K (الحركي) وزاوية α' }, { en: 'Fibrin cross-linking & fibrin level; rate of fibrin polymerization', ar: 'تشابك الفيبرين ومستواه؛ معدّل بلمرة الفيبرين' }, { en: '↑K or ↓α → <strong>cryoprecipitate</strong>', ar: '↑K أو ↓α → <strong>راسب قري</strong>' } ],
                [ { en: 'MA (maximum amplitude)', ar: 'MA (السعة العظمى)' }, { en: 'Peak clot strength / platelet function', ar: 'ذروة قوة الخثرة / وظيفة الصفيحات' }, { en: '↓MA → <strong>platelets or DDAVP</strong>', ar: '↓MA → <strong>صفيحات أو DDAVP</strong>' } ],
                [ { en: 'LY30', ar: 'LY30' }, { en: '% clot lysis 30 min after MA (fibrinolysis)', ar: '% انحلال الخثرة بعد 30 د من MA (انحلال الفيبرين)' }, { en: '↑LY30 → <strong>TXA</strong>', ar: '↑LY30 → <strong>TXA</strong>' } ]
              ]
            },
            { type: 'table', hy: '★★ أنماط TEG حسب المرض (شكل 100.4)',
              caption: { en: 'Characteristic TEG patterns by disorder', ar: 'أنماط TEG المميِّزة حسب الاضطراب' },
              headers: [ { en: 'Disorder', ar: 'الاضطراب' }, { en: 'TEG signature', ar: 'البصمة على TEG' } ],
              rows: [
                [ { en: 'Hemophilia (factor deficiency)', ar: 'الناعور (عوز عامل)' }, { en: '<strong>Prolonged R time</strong> as factor level falls (longer with lower factor); mild cases may look normal. Very low thrombin can also weaken clot strength.', ar: '<strong>زمن R مطوّل</strong> كلما هبط العامل (أطول مع عامل أقل)؛ والحالات الخفيفة قد تبدو طبيعية. والثرومبين الشديد الانخفاض قد يُضعف قوّة الخثرة أيضاً.' } ],
                [ { en: 'Primary hyperfibrinolysis', ar: 'فرط انحلال فيبرين أولي' }, { en: '<strong>↑LY30 with ↓MA</strong> — clot breaks down faster than it forms; <strong>R and K times stay roughly normal</strong> (curve peaks early then collapses).', ar: '<strong>↑LY30 مع ↓MA</strong> — الخثرة تتفكّك أسرع من تشكّلها؛ و<strong>زمنا R وK يبقيان شبه طبيعيين</strong> (المنحنى يبلغ ذروته باكراً ثم ينهار).' } ],
                [ { en: 'DIC — stage 1 (hypercoagulable)', ar: 'DIC — المرحلة 1 (فرط تخثّر)' }, { en: '<strong>↓R & ↓K, ↑MA, ↑α-angle, moderately ↑LY30</strong> (lysis is an appropriate response to thrombosis).', ar: '<strong>↓R و↓K، ↑MA، ↑زاوية α، و↑LY30 معتدل</strong> (الانحلال استجابة مناسبة للخثار).' } ],
                [ { en: 'DIC — stage 2 (consumptive)', ar: 'DIC — المرحلة 2 (استهلاكية)' }, { en: 'If untreated → <strong>everything hypocoagulable: ↑R & ↑K, ↓MA, ↓α-angle</strong> (factors/platelets consumed).', ar: 'إن لم تُعالَج → <strong>كل شيء ناقص التخثّر: ↑R و↑K، ↓MA، ↓زاوية α</strong> (استهلاك العوامل/الصفيحات).' } ]
              ]
            },
            { type: 'info-box', variant: 'warning', html: {
              en: 'TEG/ROTEM accuracy may be <strong>worse in patients on anticoagulants/antiplatelets</strong> — interpret per individual.',
              ar: 'دقّة TEG/ROTEM قد تكون <strong>أسوأ لدى المرضى على مضادات تخثّر/صفيحات</strong> — فسّرها فردياً.'
            }}
          ]
        }
      ]
    },

    /* ===================== 7) التدبير الإرقائي ===================== */
    {
      id: 'management',
      title: { en: 'Hemostatic Management & Surgical Control', ar: 'التدبير الإرقائي والسيطرة الجراحية' },
      intro: {
        en: 'Source: Sabiston 22e, Ch.100 — Management: common hemostatic medications, special considerations, surgical & topical agents, hematomas.',
        ar: 'المصدر: Sabiston ط22، فصل 100 — التدبير: الأدوية الإرقائية، اعتبارات خاصة، العوامل الجراحية والموضعية، الأورام الدموية.'
      },
      blocks: [
        {
          type: 'table', hy: '★★ الأدوية الإرقائية الشائعة',
          caption: { en: 'Common hemostatic medications', ar: 'الأدوية الإرقائية الشائعة' },
          headers: [ { en: 'Agent', ar: 'العامل' }, { en: 'Contents / mechanism', ar: 'المحتوى / الآلية' }, { en: 'Key points', ar: 'نقاط مهمة' } ],
          rows: [
            [ { en: 'Plasma (FFP)', ar: 'البلازما (FFP)' }, { en: 'Contains <strong>all coagulation factors + fibrinogen, albumin, proteins C & S, antithrombin, TFPI</strong>. FFP must be thawed.', ar: 'يحوي <strong>كل عوامل التخثّر + فيبرينوجين، ألبومين، بروتيني C وS، مضاد الثرومبين، TFPI</strong>. وFFP يُذاب قبل النقل.' }, { en: 'Empiric VKA reversal when PCC unavailable, emergency surgery, consumptive coagulopathy. Risks: infection, sepsis, MOF, <strong>TRALI</strong>, ARDS. Use cautiously & intentionally.', ar: 'عكس VKA تجريبياً عند غياب PCC، الجراحة الإسعافية، الاعتلال الاستهلاكي. مخاطر: إنتان، عوز أعضاء، <strong>TRALI</strong>، ARDS. استخدمه بحذر وقصد.' } ],
            [ { en: 'Prothrombin complex concentrate (PCC)', ar: 'مركّز معقّد البروثرومبين (PCC)' }, { en: 'Plasma-derived factors <strong>II, VII, IX, X + proteins C & S</strong> (vitamin K–dependent).', ar: 'عوامل مشتقة من البلازما <strong>II، VII، IX، X + بروتيني C وS</strong> (معتمِدة على فيتامين K).' }, { en: '<strong>First-line for emergent VKA reversal.</strong> Vs plasma: fewer reactions, more available, <strong>less volume</strong> (↓overload). Studied in trauma, ESLD, anti-Xa reversal.', ar: '<strong>الخط الأول لعكس VKA الإسعافي.</strong> مقابل البلازما: تفاعلات أقل، توفّر أكبر، <strong>حجم أقل</strong> (↓فرط حمل). دُرس في الرضّ وESLD وعكس anti-Xa.' } ],
            [ { en: 'Cryoprecipitate', ar: 'الراسب القري' }, { en: 'Contains <strong>FVIII, FXIII, fibrinogen, fibronectin, antithrombin, vWF</strong>.', ar: 'يحوي <strong>FVIII، FXIII، فيبرينوجين، فيبرونكتين، مضاد ثرومبين، vWF</strong>.' }, { en: 'Fibrinogen is the <strong>first factor depleted</strong> in acute bleeding; post-trauma <strong>hypofibrinogenemia</strong> → highest massive-transfusion & mortality risk. Lower volume, higher fibrinogen than FFP. <strong>PROMMTT</strong> (secondary analysis): cryoprecipitate recipients were sicker and <strong>showed no significant survival benefit</strong>, but protocols varied widely — timing/indications still need study.', ar: 'الفيبرينوجين <strong>أول عامل يستنفد</strong> في النزف الحاد؛ ونقص الفيبرينوجين بعد الرضّ → أعلى خطر نقل كتلي ووفاة. حجم أقل وفيبرينوجين أعلى من FFP. و<strong>PROMMTT</strong> (تحليل ثانوي): متلقّو الراسب القري كانوا أشدّ مرضاً و<strong>لم يُظهروا فائدة بقيا ذات دلالة</strong>، لكن البروتوكولات تباينت كثيراً — التوقيت/الاستطبابات تحتاج دراسة.' } ],
            [ { en: 'Desmopressin (DDAVP)', ar: 'ديسموبريسين (DDAVP)' }, { en: 'Synthetic vasopressin analog; stimulates <strong>V2 receptors</strong> → releases endothelial <strong>vWF</strong> and ↑<strong>FVIII</strong>. IV/intranasal/SC.', ar: 'نظير فازوبريسين صناعي؛ يحفّز <strong>مستقبلات V2</strong> → يطلق <strong>vWF</strong> البطاني ويرفع <strong>FVIII</strong>. وريدي/أنفي/تحت جلد.' }, { en: 'Useful in hemophilia, vWD, chronic liver/renal disease. <strong>ADH effect → severe hyponatremia/seizures</strong>; also flushing, CV effects. Effect is <strong>transient</strong> — time it to surgery; monitor Na & fluids.', ar: 'مفيد في الناعور وvWD والداء الكبدي/الكلوي المزمن. <strong>أثر ADH → نقص صوديوم شديد/اختلاجات</strong>؛ وتورّد وآثار قلبية. والأثر <strong>عابر</strong> — وقّته مع الجراحة؛ راقب الصوديوم والسوائل.' } ],
            [ { en: 'Tranexamic acid (TXA)', ar: 'حمض الترانيكساميك (TXA)' }, { en: 'Binds <strong>plasminogen</strong> → blocks conversion to plasmin → prevents fibrin degradation (antifibrinolytic). Also anti-inflammatory (inhibits complement).', ar: 'يرتبط بـ<strong>البلازمينوجين</strong> → يمنع تحوّله إلى بلازمين → يمنع تحلّل الفيبرين (مضاد انحلال). ومضاد التهاب أيضاً (يثبّط المتمّمة).' }, { en: 'For <strong>hyperfibrinolysis</strong> (↑LY30 / ↑FDPs); obstetric, trauma, major surgery. <strong>CRASH</strong> trials: benefit if given <strong>within 3 h</strong> of trauma (dose/interval still unclear). <strong>PATCH-Trauma</strong> (prehospital TXA): no significant difference in <strong>6-month survival with favorable function</strong>. Risks: <strong>thromboembolism, seizures</strong>.', ar: 'للـ<strong>فرط انحلال الفيبرين</strong> (↑LY30 / ↑FDPs)؛ توليدي، رضّ، جراحة كبرى. وتجارب <strong>CRASH</strong>: فائدة إذا أُعطي <strong>خلال 3 ساعات</strong> من الرضّ (الجرعة/الفاصل لا يزالان غير واضحين). و<strong>PATCH-Trauma</strong> (TXA قبل المستشفى): لا فرق ذو دلالة في <strong>البقيا بعد 6 أشهر مع وظيفة مقبولة</strong>. مخاطر: <strong>خثار، اختلاجات</strong>.' } ]
          ]
        },
        {
          type: 'card', hy: '★ اعتبارات علاجية خاصة',
          title: { en: 'Special considerations (vWD, hemophilia, TIC)', ar: 'اعتبارات خاصة (vWD، الناعور، TIC)' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: '<strong>vWD by type:</strong> Type I responds to <strong>DDAVP</strong> (releases pre-made endothelial vWF). Type III (no vWF synthesis) won\'t respond → give <strong>vWF/FVIII replacement</strong> (also most type II). In bleeding/surgery, <strong>normalize & maintain vWF & FVIII for the first 5–10 days</strong> post-procedure.', ar: '<strong>vWD حسب النمط:</strong> النمط I يستجيب لـ<strong>DDAVP</strong> (يطلق vWF بطاني مُصنَّع سابقاً). والنمط III (لا تصنيع vWF) لن يستجيب → أعطِ <strong>تعويض vWF/FVIII</strong> (وكذلك معظم النمط II). وفي النزف/الجراحة، <strong>طبّع وحافظ على vWF وFVIII أول 5–10 أيام</strong> بعد الإجراء.' },
              { en: '<strong>Hemophilia:</strong> mainstay = replace the deficient factor. Modern <strong>plasma-derived/recombinant FVIII or FIX concentrates</strong> (longer half-lives reduce prophylaxis frequency); cryoprecipitate/PCC/plasma were traditional. <strong>DDAVP</strong> only for mild HA (boosts endogenous FVIII; not for acute bleeds). Gene-transfer: not yet durable. <strong>Emicizumab</strong> = bispecific antibody mimicking FVIII by bridging FIXa & FX → <strong>unaffected by FVIII inhibitors</strong>; HAVEN-1 showed <strong>87% lower bleed rate</strong> in HA with inhibitors.', ar: '<strong>الناعور:</strong> الأساس = تعويض العامل الناقص. و<strong>مركّزات FVIII أو FIX مشتقة/مأشوبة</strong> حديثة (أعمار أطول تقلّل تواتر الوقاية)؛ والراسب القري/PCC/البلازما كانت تقليدية. و<strong>DDAVP</strong> للـ HA الخفيف فقط (يعزّز FVIII الذاتي؛ ليس للنزف الحاد). والعلاج الجيني: غير دائم بعد. و<strong>إيميسيزوماب</strong> = ضدّ ثنائي النوعية يحاكي FVIII بربط FIXa وFX → <strong>لا تؤثّر فيه مثبّطات FVIII</strong>؛ وHAVEN-1 أظهر <strong>↓87% بمعدّل النزف</strong> في HA مع مثبّطات.' },
              { en: '<strong>TIC:</strong> transfuse <strong>1:1:1 (plasma:platelets:RBC)</strong> early to limit dilution & replete factors. <strong>PROPPR</strong>: no 24-h/30-day mortality difference vs 1:1:2, but <strong>1:1:1 achieved more hemostasis & fewer exsanguination deaths</strong>. TEG may guide transfusion better than standard labs.', ar: '<strong>TIC:</strong> انقل <strong>1:1:1 (بلازما:صفيحات:كريات حمر)</strong> باكراً للحدّ من التمديد وتعويض العوامل. و<strong>PROPPR</strong>: لا فرق بوفيات 24 سا/30 يوماً مقابل 1:1:2، لكن <strong>1:1:1 حقّق إرقاءً أكثر ووفيات نزف أقل</strong>. وTEG قد يوجّه النقل أفضل من المخابر القياسية.' }
            ]}
          ]
        },
        {
          type: 'table', hy: '★ العوامل الموضعية والفعّالة حيوياً (السيطرة الجراحية)',
          caption: { en: 'Intraoperative hemostasis: topical & biologic agents', ar: 'الإرقاء داخل العمل: عوامل موضعية وفعّالة حيوياً' },
          headers: [ { en: 'Agent / class', ar: 'العامل / الصنف' }, { en: 'Mechanism / notes', ar: 'الآلية / ملاحظات' } ],
          rows: [
            [ { en: 'Electrocautery & suture ligation / clips', ar: 'الكي الكهربائي وربط الخيط / المشابك' }, { en: '<strong>First-line</strong> for active surgical bleeding (heat seals vessels; ligation/clips are physical barriers).', ar: '<strong>الخط الأول</strong> للنزف الجراحي الفعّال (الحرارة تسدّ الأوعية؛ الربط/المشابك حواجز فيزيائية).' } ],
            [ { en: 'Bone wax / Ostene', ar: 'شمع العظم / Ostene' }, { en: 'Physical tamponade barrier. Bone wax = <strong>nonabsorbable</strong>, foreign-body infection risk; <strong>Ostene = absorbable</strong>, no effect on bone healing/inflammation.', ar: 'حاجز دكّ فيزيائي. شمع العظم <strong>غير ممتصّ</strong>، خطر إنتان جسم غريب؛ و<strong>Ostene ممتصّ</strong>، لا يؤثّر بالتئام العظم/الالتهاب.' } ],
            [ { en: 'Gelatin (Gelfoam, Surgifoam)', ar: 'جيلاتين (Gelfoam, Surgifoam)' }, { en: 'Porcine; activated by blood → matrix promoting platelet aggregation & clotting.', ar: 'خنزيري؛ يُفعَّل بالدم → قالب يعزّز تكدّس الصفيحات والتخثّر.' } ],
            [ { en: 'Collagen (Avitene)', ar: 'كولاجين (Avitene)' }, { en: '↑platelet function + activates intrinsic pathway → <strong>better in heparinized patients</strong>; less effective in <strong>thrombocytopenia</strong>. Supplied as <strong>powder, dry sheets, or paste</strong>; like the cellulose agents it may be <strong>left in situ to resorb over ~4–6 weeks</strong>.', ar: '↑وظيفة الصفيحات + يفعّل المسلك الداخلي → <strong>أفضل في المهبرَنين</strong>؛ أقلّ فعالية في <strong>نقص الصفيحات</strong>. ويتوفّر بهيئة <strong>مسحوق أو صفائح جافّة أو معجون</strong>؛ ومثل عوامل السيللوز يمكن <strong>تركه في مكانه ليتحلّل خلال ~4–6 أسابيع</strong>.' } ],
            [ { en: 'Cellulose (Surgicel)', ar: 'سيللوز (Surgicel)' }, { en: 'Oxidized cellulose: platelet aggregation + <strong>low pH caustic</strong> → coagulative necrosis + swells (tamponade); <strong>antimicrobial</strong>.', ar: 'سيللوز مؤكسَد: تكدّس صفيحات + <strong>كاوٍ منخفض pH</strong> → نخر تخثّري + انتفاخ (دكّ)؛ <strong>مضاد جراثيم</strong>.' } ],
            [ { en: 'Caustic (silver nitrate, zinc chloride)', ar: 'كاوية (نترات فضة، كلوريد زنك)' }, { en: 'Protein precipitation & vessel occlusion; <strong>superficial wounds only</strong> (avoid large/open wounds); antimicrobial, easy in clinic.', ar: 'ترسيب بروتين وانسداد وعاء؛ <strong>للجروح السطحية فقط</strong> (تجنّب الكبيرة/المفتوحة)؛ مضاد جراثيم، سهل في العيادة.' } ],
            [ { en: 'Microporous polysaccharide hemospheres (MPH)', ar: 'كريات سكاريد مسامية دقيقة (MPH)' }, { en: 'Hydrophilic; bind platelets & factors and act as a clot matrix.', ar: 'محبّة للماء؛ تربط الصفيحات والعوامل وتعمل كقالب خثرة.' } ],
            [ { en: 'Synthetic sealants (cyanoacrylate, PEG, BioGlue)', ar: 'مواد سدّ صناعية (سيانوأكريلات، PEG، BioGlue)' }, { en: 'Rapidly polymerizing adhesives. <strong>BioGlue</strong> (glutaraldehyde + bovine albumin) seals tissue/grafts → option for <strong>larger vessels/anastomoses</strong>.', ar: 'لواصق سريعة البلمرة. و<strong>BioGlue</strong> (غلوتارألدهيد + ألبومين بقري) يسدّ النسيج/الطعوم → خيار للـ<strong>أوعية الكبرى/المفاغرات</strong>.' } ],
            [ { en: 'Topical thrombin', ar: 'ثرومبين موضعي' }, { en: 'Bovine/human/recombinant; converts fibrinogen→fibrin; upregulates FV, VIII, XI. Often combined with gelatin. (Beware bovine-thrombin coagulopathy.)', ar: 'بقري/بشري/مأشوب؛ يحوّل الفيبرينوجين→فيبرين؛ ويرفع FV، VIII، XI. غالباً مع الجيلاتين. (احذر اعتلال الثرومبين البقري.)' } ],
            [ { en: 'Fibrin sealants (Tisseal, Artiss)', ar: 'مواد سدّ فيبرينية (Tisseal, Artiss)' }, { en: 'Fibrinogen + thrombin + calcium + FXIII (boost common pathway); some add TXA/aprotinin. Reabsorbed ~2 weeks. <strong>Not for high-volume arterial/venous bleeding</strong> (thrombus can embolize).', ar: 'فيبرينوجين + ثرومبين + كالسيوم + FXIII (تعزيز المسلك المشترك)؛ بعضها يضيف TXA/أبروتينين. يُمتصّ ~أسبوعين. <strong>ليست للنزف الشرياني/الوريدي غزير الحجم</strong> (قد تنصمّ الخثرة).' } ],
            [ { en: 'Flowable agents (Floseal, Surgiflo)', ar: 'عوامل سيّالة (Floseal, Surgiflo)' }, { en: 'Combine a gelatin scaffold + active biologic (topical thrombin) — multifactorial.', ar: 'تجمع قالب جيلاتين + بيولوجياً فعّالاً (ثرومبين موضعي) — متعدّد الآليات.' } ]
          ]
        },
        {
          type: 'card', hy: '★ الأورام الدموية (عضلية وبعد العمل)',
          title: { en: 'Spontaneous & postoperative hematomas', ar: 'الأورام الدموية العفوية وبعد العمل' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: '<strong>Spontaneous intramuscular hematomas</strong> are rare; mostly managed conservatively. Risk factors: advanced age, anticoagulant/antiplatelet therapy, hematologic disorders, CKD. <strong>Rectus sheath</strong> (epigastric artery injury) → abdominal pain/distension/ecchymosis/peritonitis. <strong>Retroperitoneal/iliopsoas</strong> → groin pain, muscle dysfunction, femoral-nerve compression (paresthesia/paralysis).', ar: '<strong>الأورام الدموية العضلية العفوية</strong> نادرة؛ غالباً تُدبَّر تحفّظياً. عوامل الخطر: تقدّم العمر، مضادات تخثّر/صفيحات، اضطرابات دموية، قصور كلوي مزمن. <strong>غمد المستقيمة</strong> (أذية الشريان الشرسوفي) → ألم/انتفاخ بطني/كدمات/التهاب صفاق. و<strong>خلف الصفاق/الحرقفي القطني</strong> → ألم أربية، خلل عضلي، انضغاط العصب الفخذي (مذل/شلل).' },
              { en: '<strong>CT is the gold standard</strong> (deep location); <strong>CT angiography</strong> identifies active bleeding. Initial: fluids, analgesia, <strong>reverse anticoagulation</strong>, transfuse if needed. If unstable / ongoing transfusion / neuro symptoms / persistent pain / compartment syndrome → <strong>percutaneous arterial embolization (first-line)</strong>, or surgical decompression + ligation if no embolization target.', ar: '<strong>التصوير المقطعي هو المعيار الذهبي</strong> (الموقع العميق)؛ و<strong>التصوير المقطعي الوعائي</strong> يحدّد النزف الفعّال. البدئي: سوائل، تسكين، <strong>عكس مضاد التخثّر</strong>، نقل عند الحاجة. وإن كان غير مستقرّ / نقل مستمرّ / أعراض عصبية / ألم مستمرّ / متلازمة حجيرة → <strong>إصمام شرياني عبر الجلد (الخط الأول)</strong>، أو إزالة ضغط جراحية + ربط إن لم يوجد وعاء هدف.' },
              { en: '<strong>Postoperative hematomas:</strong> from inadequate hemostasis, capillary ooze, dead space, coagulopathy; postop SBP ~160 mm Hg linked to formation (panniculectomy). Small ones self-resolve; large → pain, dehiscence, <strong>skin ischemic necrosis</strong>, infection → <strong>evacuate</strong>. <strong>Expanding NECK hematoma = airway emergency → immediate surgical decompression.</strong> Drains reduce dead space but risk infection.', ar: '<strong>الأورام بعد العمل:</strong> من إرقاء ناقص، نزّ شعري، فراغ ميت، اعتلال تخثّر؛ وضغط انقباضي ~160 ملم زئبق بعد العمل مرتبط بتشكّلها (استئصال السدلة). الصغيرة تزول ذاتياً؛ الكبيرة → ألم، تفزّر، <strong>نخر إقفاري جلدي</strong>، إنتان → <strong>إفراغ</strong>. و<strong>الورم الدموي العنقي المتوسّع = طارئ هوائي → إزالة ضغط جراحية فورية.</strong> والمنزح يقلّل الفراغ الميت لكنه يخاطر بالإنتان.' }
            ]}
          ]
        }
      ]
    },

    /* ===================== 8) مضادات التخثّر/الصفيحات والعكس ===================== */
    {
      id: 'drugs',
      title: { en: 'Anticoagulant & Antiplatelet Drugs (+ Reversal)', ar: 'مضادات التخثّر والصفيحات (+ العكس)' },
      intro: {
        en: 'Source: Sabiston 22e, Ch.100 — Iatrogenic coagulopathies & Tables 100.2/100.3 (anticoagulation & antiplatelet therapies and reversal).',
        ar: 'المصدر: Sabiston ط22، فصل 100 — اعتلالات التخثّر علاجية المنشأ وجدولا 100.2/100.3 (مضادات التخثّر والصفيحات وعكسها).'
      },
      blocks: [
        {
          type: 'info-box', variant: 'warning',
          html: {
            en: 'Weigh therapeutic benefit against bleeding risk for each patient. On <strong>warfarin</strong>, the annual bleeding incidence is <strong>~15–20%</strong>, with <strong>~1–3% life-threatening bleeding/year</strong> — know each drug\'s mechanism and reversal agent to correct emergencies fast.',
            ar: 'وازِن المنفعة العلاجية مقابل خطر النزف لكل مريض. وعلى <strong>الوارفارين</strong> يبلغ معدّل النزف السنوي <strong>~15–20%</strong>، مع <strong>~1–3% نزف مهدِّد للحياة/سنة</strong> — اعرف آلية كل دواء وعامل عكسه لتصحيح الطوارئ بسرعة.'
          }
        },
        {
          type: 'table', hy: '★★ مضادات التخثّر (جدول 100.2)',
          caption: { en: 'Common anticoagulants — route, mechanism, half-life, clearance, reversal', ar: 'مضادات التخثّر الشائعة — الطريق، الآلية، نصف العمر، التصفية، العكس' },
          headers: [ { en: 'Drug', ar: 'الدواء' }, { en: 'Route', ar: 'الطريق' }, { en: 'Mechanism', ar: 'الآلية' }, { en: 'Half-life', ar: 'نصف العمر' }, { en: 'Clearance', ar: 'التصفية' }, { en: 'Reversal', ar: 'العكس' } ],
          rows: [
            [ { en: 'Heparin (UFH)', ar: 'هيبارين (UFH)' }, { en: 'Parenteral', ar: 'حقني' }, { en: 'Binds antithrombin → inhibits thrombin (& FXa)', ar: 'يرتبط بمضاد الثرومبين → يثبّط الثرومبين (وFXa)' }, { en: '30–90 min', ar: '30–90 د' }, { en: 'Reticuloendothelial system', ar: 'الجهاز الشبكي البطاني' }, { en: '<strong>Protamine</strong>', ar: '<strong>بروتامين</strong>' } ],
            [ { en: 'LMWH', ar: 'هيبارين منخفض الوزن (LMWH)' }, { en: 'Parenteral', ar: 'حقني' }, { en: 'Activates antithrombin → inactivates <strong>FXa</strong> & prothrombin', ar: 'يفعّل مضاد الثرومبين → يعطّل <strong>FXa</strong> والبروثرومبين' }, { en: '3–6 h', ar: '3–6 سا' }, { en: 'Renal', ar: 'كلوية' }, { en: 'Protamine (partial)', ar: 'بروتامين (جزئي)' } ],
            [ { en: 'Fondaparinux', ar: 'فوندابارينوكس' }, { en: 'Parenteral', ar: 'حقني' }, { en: 'Highly selective antithrombin binding → inhibits <strong>FXa</strong>', ar: 'ارتباط انتقائي عالٍ بمضاد الثرومبين → يثبّط <strong>FXa</strong>' }, { en: '17–21 h', ar: '17–21 سا' }, { en: 'Renal', ar: 'كلوية' }, { en: 'Andexanet alfa; (rFVIIa)', ar: 'أنديكسانيت ألفا؛ (rFVIIa)' } ],
            [ { en: 'Bivalirudin / argatroban', ar: 'بيفاليرودين / أرغاتروبان' }, { en: 'Parenteral', ar: 'حقني' }, { en: '<strong>Direct thrombin inhibitor</strong> — typically used for <strong>HIT</strong>', ar: '<strong>مثبّط ثرومبين مباشر</strong> — يُستخدم عادةً لـ<strong>HIT</strong>' }, { en: 'Bivalirudin 25 min; argatroban 40–50 min', ar: 'بيفاليرودين 25 د؛ أرغاتروبان 40–50 د' }, { en: 'Bivalirudin: renal; argatroban: hepatic', ar: 'بيفاليرودين: كلوي؛ أرغاتروبان: كبدي' }, { en: 'PCC', ar: 'PCC' } ],
            [ { en: 'Warfarin (coumarin)', ar: 'وارفارين (كومارين)' }, { en: 'Enteral', ar: 'فموي' }, { en: '<strong>Vitamin K antagonist</strong> — inhibits activation of vitamin K–dependent factors <strong>II, VII, IX, X</strong>', ar: '<strong>مضاد فيتامين K</strong> — يثبّط تفعيل العوامل المعتمِدة على فيتامين K <strong>II، VII، IX، X</strong>' }, { en: '35 h', ar: '35 سا' }, { en: 'Hepatic', ar: 'كبدية' }, { en: '<strong>Vitamin K; PCC or FFP</strong>', ar: '<strong>فيتامين K؛ PCC أو FFP</strong>' } ],
            [ { en: 'Dabigatran (Pradaxa)', ar: 'دابيغاتران (Pradaxa)' }, { en: 'Enteral', ar: 'فموي' }, { en: '<strong>Direct thrombin inhibitor</strong>', ar: '<strong>مثبّط ثرومبين مباشر</strong>' }, { en: '12–17 h', ar: '12–17 سا' }, { en: 'Renal', ar: 'كلوية' }, { en: '<strong>Idarucizumab (Praxbind)</strong>; cryoprecipitate; PCC', ar: '<strong>إيداروسيزوماب (Praxbind)</strong>؛ راسب قري؛ PCC' } ],
            [ { en: 'DOACs: rivaroxaban (Xarelto), apixaban (Eliquis), edoxaban (Savaysa), betrixaban', ar: 'DOACs: ريفاروكسابان، أبيكسابان، إيدوكسابان، بيتريكسابان' }, { en: 'Enteral', ar: 'فموي' }, { en: 'Bind directly to <strong>FXa</strong> (or prothrombin) without first binding antithrombin (direct oral <strong>FXa inhibitors</strong>)', ar: 'ترتبط مباشرةً بـ<strong>FXa</strong> (أو البروثرومبين) دون ارتباط مسبق بمضاد الثرومبين (مثبّطات <strong>FXa</strong> فموية مباشرة)' }, { en: 'Apixaban 12 h; rivaroxaban 5–13 h; edoxaban 10–14 h', ar: 'أبيكسابان 12 سا؛ ريفاروكسابان 5–13 سا؛ إيدوكسابان 10–14 سا' }, { en: 'Apixaban 25% renal/75% fecal; rivaroxaban hepatic+renal; edoxaban renal+fecal', ar: 'أبيكسابان 25% كلوي/75% برازي؛ ريفاروكسابان كبدي+كلوي؛ إيدوكسابان كلوي+برازي' }, { en: '<strong>Andexanet alfa</strong> (= recombinant FXa); PCC', ar: '<strong>أنديكسانيت ألفا</strong> (= FXa مأشوب)؛ PCC' } ]
          ]
        },
        {
          type: 'info-box', variant: 'success',
          html: {
            en: 'Reversal pearls: <strong>Andexanet alfa = recombinant factor Xa</strong> decoy (reverses Xa inhibitors). <strong>Idarucizumab = monoclonal antibody that binds dabigatran.</strong>',
            ar: 'لآلئ العكس: <strong>أنديكسانيت ألفا = عامل Xa مأشوب</strong> خادع (يعكس مثبّطات Xa). و<strong>إيداروسيزوماب = ضدّ وحيد النسيلة يرتبط بالدابيغاتران.</strong>'
          }
        },
        {
          type: 'table', hy: '★★ مضادات الصفيحات (جدول 100.3)',
          caption: { en: 'Common antiplatelet therapies', ar: 'مضادات الصفيحات الشائعة' },
          headers: [ { en: 'Drug(s)', ar: 'الدواء/الأدوية' }, { en: 'Mechanism', ar: 'الآلية' }, { en: 'Reversal / periop', ar: 'العكس / حول العمل' } ],
          rows: [
            [ { en: 'Aspirin (ASA)', ar: 'الأسبرين (ASA)' }, { en: 'Irreversibly inhibits <strong>COX-1</strong> → ↓prostaglandin H2 & <strong>thromboxane A2</strong> → impaired platelet activation/aggregation', ar: 'يثبّط <strong>COX-1</strong> لا عكوساً → ↓بروستاغلاندين H2 و<strong>ثرومبوكسان A2</strong> → خلل تفعيل/تكدّس الصفيحات' }, { en: 'No specific reversal. <strong>Stop 7–10 days</strong> before elective surgery; for acute bleeding consider <strong>platelets or DDAVP</strong>', ar: 'لا عكس نوعي. <strong>أوقفه 7–10 أيام</strong> قبل الجراحة الانتقائية؛ وللنزف الحاد فكّر بـ<strong>صفيحات أو DDAVP</strong>' } ],
            [ { en: 'Clopidogrel, ticagrelor, prasugrel, cangrelor', ar: 'كلوبيدوغريل، تيكاغريلور، براسوغريل، كانغريلور' }, { en: 'Thienopyridines — irreversibly block <strong>P2Y12 ADP receptors</strong> → prevent aggregation', ar: 'ثيينوبيريدينات — تحصر <strong>مستقبلات P2Y12 لـ ADP</strong> لا عكوساً → تمنع التكدّس' }, { en: 'No specific reversal. <strong>Stop clopidogrel 5 days</strong> before elective surgery; acute bleeding → platelets or DDAVP', ar: 'لا عكس نوعي. <strong>أوقف الكلوبيدوغريل 5 أيام</strong> قبل الجراحة الانتقائية؛ النزف الحاد → صفيحات أو DDAVP' } ],
            [ { en: 'Dipyridamole', ar: 'ديبيريدامول' }, { en: 'Inhibits cAMP phosphodiesterase → ↑platelet cAMP & ↓thromboxane A2 → impaired function', ar: 'يثبّط فوسفودايإستراز cAMP → ↑cAMP الصفيحي و↓ثرومبوكسان A2 → خلل وظيفي' }, { en: 'No specific reversal; consider platelets/DDAVP', ar: 'لا عكس نوعي؛ فكّر بصفيحات/DDAVP' } ],
            [ { en: 'Cilostazol', ar: 'سيلوستازول' }, { en: '<strong>Phosphodiesterase-3 inhibitor</strong> (similar to dipyridamole)', ar: '<strong>مثبّط فوسفودايإستراز-3</strong> (شبيه بالديبيريدامول)' }, { en: 'No specific reversal; consider platelets/DDAVP', ar: 'لا عكس نوعي؛ فكّر بصفيحات/DDAVP' } ],
            [ { en: 'Abciximab, eptifibatide, tirofiban', ar: 'أبسيكسيماب، إبتيفيباتيد، تيروفيبان' }, { en: 'Inhibit <strong>GPIIb/IIIa</strong> → platelets cannot bind fibrin/aggregate', ar: 'تثبّط <strong>GPIIb/IIIa</strong> → الصفيحات لا تربط الفيبرين/تتكدّس' }, { en: 'No specific reversal; consider platelets/DDAVP', ar: 'لا عكس نوعي؛ فكّر بصفيحات/DDAVP' } ]
          ]
        }
      ]
    },

    /* ===================== 9) الخثار الوريدي/الشرياني (Virchow) ===================== */
    {
      id: 'vte',
      title: { en: 'VTE & Arterial Thrombosis — Pathophysiology', ar: 'الخثار الوريدي/الشرياني — الإمراض' },
      intro: {
        en: 'Source: Sabiston 22e, Ch.100 — The Hypercoagulable State: Pathophysiology of VTE & Arterial Thrombosis.',
        ar: 'المصدر: Sabiston ط22، فصل 100 — الحالة فرط التخثّرية: إمراض VTE والخثار الشرياني.'
      },
      blocks: [
        {
          type: 'paragraph',
          html: {
            en: `<strong>VTE</strong> (DVT + PE) is a major source of morbidity/mortality in trauma and major surgery — causing <strong>>50,000 US deaths/year</strong>, with <strong>25% of VTEs occurring perioperatively</strong>. Its pathogenesis is best framed by <strong>Virchow's triad</strong>. Arterial thrombosis is much less common perioperatively (depends on surgery type & comorbidities) and can present as <strong>stroke, MI, or acute limb/mesenteric ischemia</strong>.`,
            ar: `<strong>VTE</strong> (DVT + PE) مصدر رئيسي للمراضة/الوفيات في الرضّ والجراحة الكبرى — يسبّب <strong>>50,000 وفاة أمريكية/سنة</strong>، مع <strong>25% من حالات VTE حول العمل الجراحي</strong>. وإمراضه يُؤطَّر أفضلَ ما يكون بـ<strong>ثالوث فيرشو</strong>. والخثار الشرياني أندر حول العمل بكثير (يعتمد على نوع الجراحة والإمراضيات المرافقة) وقد يتظاهر بـ<strong>سكتة، احتشاء قلب، أو إقفار طرف/مساريقي حاد</strong>.`
          }
        },
        {
          type: 'card', highlight: true, hy: '★★ ثالوث فيرشو (Virchow)',
          title: { en: "Virchow's triad", ar: 'ثالوث فيرشو' },
          blocks: [
            { type: 'table',
              caption: { en: 'Three contributors to venous thrombosis', ar: 'ثلاثة مساهمين في الخثار الوريدي' },
              headers: [ { en: 'Component', ar: 'المكوّن' }, { en: 'Mechanism', ar: 'الآلية' } ],
              rows: [
                [ { en: 'Hypercoagulability', ar: 'فرط التخثّر' }, { en: 'Procoagulant blood — hereditary or acquired thrombophilias (next sections).', ar: 'دم مُخثِّر — أهبات خثرية وراثية أو مكتسبة (الأقسام التالية).' } ],
                [ { en: 'Endothelial damage / dysfunction', ar: 'أذية/خلل بطاني' }, { en: 'Vein-wall injury exposes blood to extravascular TF. Even <strong>without</strong> disruption, hypoxia/inflammatory cytokines make endothelium & monocytes express <strong>TF</strong> and induce <strong>P-selectin</strong>, which tethers TF-bearing monocytes → procoagulant milieu.', ar: 'أذية جدار الوريد تعرّض الدم لـ TF خارج وعائي. وحتى <strong>بدون</strong> تمزّق، نقص الأكسجة/السيتوكينات الالتهابية تجعل البطانة والوحيدات تعبّر عن <strong>TF</strong> وتحرّض <strong>P-selectin</strong> الذي يربط وحيدات حاملة لـ TF → بيئة مُخثِّرة.' } ],
                [ { en: 'Venous stasis', ar: 'الركود الوريدي' }, { en: 'Creates a <strong>hypoxic</strong> environment → ↑procoagulants and <strong>downregulates antithrombotic endothelial proteins</strong> (thrombomodulin, endothelial protein C receptor).', ar: 'يخلق بيئة <strong>ناقصة أكسجة</strong> → ↑المُخثِّرات و<strong>ينقص بروتينات بطانية مضادّة للخثار</strong> (ثرومبومودولين، مستقبل بروتين C البطاني).' } ]
              ]
            },
            { type: 'list', style: 'fancy', items: [
              { en: 'In VTE, thrombin from TF:FVIIa activates platelets (release <strong>polyphosphate</strong>); trapped activated neutrophils extrude <strong>NETs</strong>. Polyphosphate + NETs activate <strong>FXI</strong>, propagating coagulation.', ar: 'في VTE، الثرومبين من TF:FVIIa يفعّل الصفيحات (تطلق <strong>بولي فوسفات</strong>)؛ والعَدِلات المُفعَّلة المحتجزة تطرد <strong>NETs</strong>. والبولي فوسفات + NETs تفعّلان <strong>FXI</strong>، فتنشران التخثّر.' },
              { en: '<strong>Arterial thrombosis</strong> follows a similar Virchow-like logic: platelet activation, shear stress from dysregulated flow, endothelial damage, and/or hypercoagulability.', ar: '<strong>الخثار الشرياني</strong> يتبع منطقاً شبيهاً بفيرشو: تفعيل صفيحات، إجهاد قصّي من جريان مضطرب، أذية بطانية، و/أو فرط تخثّر.' }
            ]}
          ]
        }
      ]
    },

    /* ===================== 10) الأهبات الخثرية الوراثية (جدول 100.4) ===================== */
    {
      id: 'thrombo-inh',
      title: { en: 'Inherited Thrombophilias', ar: 'الأهبات الخثرية الوراثية' },
      intro: {
        en: 'Source: Sabiston 22e, Ch.100 — Inherited Risk of Thrombosis (Table 100.4).',
        ar: 'المصدر: Sabiston ط22، فصل 100 — الخطر الوراثي للخثار (جدول 100.4).'
      },
      blocks: [
        {
          type: 'table', hy: '★★ الأهبات الخثرية الوراثية (جدول 100.4)',
          caption: { en: 'Inherited thrombophilias — pathophysiology & diagnosis', ar: 'الأهبات الخثرية الوراثية — الإمراض والتشخيص' },
          headers: [ { en: 'Thrombophilia', ar: 'الأهبة' }, { en: 'Pathophysiology', ar: 'الإمراض' }, { en: 'Diagnosis', ar: 'التشخيص' } ],
          rows: [
            [ { en: 'Factor V Leiden (FVL)', ar: 'عامل V لايدن (FVL)' }, { en: 'Gain-of-function missense at <strong>position 506 (Arg→Gln)</strong> → <strong>APC resistance</strong> (activated protein C cleaves FV slowly)', ar: 'طفرة كسب وظيفة عند <strong>الموضع 506 (أرجينين→غلوتامين)</strong> → <strong>مقاومة APC</strong> (بروتين C المُفعَّل يشطر FV ببطء)' }, { en: 'Functional APC-resistance assay (plasma) or direct DNA testing', ar: 'مقايسة مقاومة APC الوظيفية (بلازما) أو فحص DNA مباشر' } ],
            [ { en: 'Prothrombin gene mutation (G20210A)', ar: 'طفرة جين البروثرومبين (G20210A)' }, { en: 'Missense (<strong>G→A at position 20210</strong>) → <strong>↑prothrombin/thrombin synthesis</strong>', ar: 'طفرة (<strong>G→A عند الموضع 20210</strong>) → <strong>↑تصنيع البروثرومبين/الثرومبين</strong>' }, { en: 'DNA-based methods (functional assays not used — plasma prothrombin varies)', ar: 'طرق معتمدة على DNA (لا تُستخدم المقايسات الوظيفية — مستوى البروثرومبين متغيّر)' } ],
            [ { en: 'Protein C deficiency', ar: 'عوز بروتين C' }, { en: 'Mutations on <strong>long arm of chromosome 2</strong> (>500 known). Type 1 = ↓antigen & activity; type 2 = dysfunctional, normal level', ar: 'طفرات على <strong>الذراع الطويل للصبغي 2</strong> (>500 معروفة). النمط 1 = ↓مستضدّ ونشاط؛ النمط 2 = مختلّ بمستوى طبيعي' }, { en: 'Functional assays (clot-based/chromogenic); <strong>stop VKA</strong> to avoid false positives (immunoassays miss type II)', ar: 'مقايسات وظيفية (تجلّطية/لونية)؛ <strong>أوقف VKA</strong> لتجنّب الإيجابيات الكاذبة (المناعية تفوت النمط II)' } ],
            [ { en: 'Protein S deficiency', ar: 'عوز بروتين S' }, { en: '<strong>PROS1</strong> mutation (chromosome 3) → disrupted interaction with <strong>APC and TFPI</strong>. Type I/II/III', ar: 'طفرة <strong>PROS1</strong> (صبغي 3) → اضطراب التفاعل مع <strong>APC وTFPI</strong>. النمط I/II/III' }, { en: 'Immunoassay or functional clot-based; <strong>stop OCP & VKA</strong>; confirm with a 2nd sample (levels vary by age/sex/pregnancy)', ar: 'مناعية أو وظيفية تجلّطية؛ <strong>أوقف OCP وVKA</strong>؛ أكّد بعيّنة ثانية (المستويات تتغيّر بالعمر/الجنس/الحمل)' } ],
            [ { en: 'Antithrombin deficiency', ar: 'عوز مضاد الثرومبين' }, { en: '<strong>SERPINC1</strong> mutation → cannot clear thrombin & FXa. <strong>Most severe thrombophilia.</strong> Type I (↓production) vs type II (dysfunction)', ar: 'طفرة <strong>SERPINC1</strong> → عجز عن تصفية الثرومبين وFXa. <strong>أشدّ الأهبات.</strong> النمط I (↓إنتاج) مقابل II (خلل وظيفي)' }, { en: 'Functional chromogenic or immunoassay (suspect if AT activity <80%). DOAC can falsely ↑AT on thrombin-based assays', ar: 'لونية وظيفية أو مناعية (اشتبه إذا نشاط AT <80%). وDOAC قد يرفع AT كاذباً في المقايسات المعتمدة على الثرومبين' } ],
            [ { en: 'Antiphospholipid antibody syndrome', ar: 'متلازمة أضداد الفوسفوليبيد' }, { en: 'Autoimmune; persistent antiphospholipid antibodies (<strong>LA, aCL, aβ2GPI</strong>)', ar: 'مناعي ذاتي؛ أضداد فوسفوليبيد ثابتة (<strong>LA، aCL، aβ2GPI</strong>)' }, { en: 'Test for LA, aCL, β2GPI; <strong>retest after ≥12 weeks</strong> to confirm', ar: 'افحص LA، aCL، β2GPI؛ <strong>أعِد الفحص بعد ≥12 أسبوعاً</strong> للتأكيد' } ]
          ]
        },
        {
          type: 'card', highlight: true, hy: '★★ تفاصيل أرقام الخطر',
          title: { en: 'Risk magnitudes (high-yield numbers)', ar: 'مقادير الخطر (أرقام عالية العائد)' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: '<strong>FVL = most prevalent inherited thrombophilia in White populations.</strong> Europeans: heterozygous ~4.7%, homozygous 0.06–0.25%. VTE relative risk: <strong>~6–8× heterozygous; ~80× homozygous</strong>. Recurrent VTE ↑42% (het) and <strong>OR ~2.65 (homozygous)</strong>; risk compounded by OCP, pregnancy, protein S deficiency, hyperhomocysteinemia, age. Associated with recurrent pregnancy loss & (weakly) ischemic stroke (OR ~1.25).', ar: '<strong>FVL = أشيع أهبة وراثية في البيض.</strong> الأوروبيون: متغايرة الزيجوت ~4.7%، متماثلة 0.06–0.25%. الخطر النسبي لـ VTE: <strong>~6–8× متغايرة؛ ~80× متماثلة</strong>. ومعاودة VTE ↑42% (متغايرة) و<strong>OR ~2.65 (متماثلة)</strong>؛ ويتضاعف الخطر بـ OCP والحمل وعوز بروتين S وفرط الهوموسيستئين والعمر. ومرتبطة بمعاودة فقد الحمل و(بضعف) السكتة الإقفارية (OR ~1.25).' },
              { en: '<strong>Prothrombin G20210A = 2nd most common</strong> (heterozygous ~2%; homozygous rare). <strong>~3× risk of first VTE</strong>; presents as lower-limb DVT/PE but also atypical sites — <strong>4× portal vein thrombosis</strong>. <strong>No</strong> increased recurrent-DVT risk; ↑ischemic stroke in the young (OR 1.48–7.19).', ar: '<strong>بروثرومبين G20210A = الثاني شيوعاً</strong> (متغايرة ~2%؛ متماثلة نادرة). <strong>~3× خطر أول VTE</strong>؛ يتظاهر بـ DVT/PE طرفي سفلي وأيضاً مواقع غير نمطية — <strong>4× خثار الوريد البابي</strong>. و<strong>لا</strong> زيادة بمعاودة DVT؛ ↑السكتة الإقفارية لدى الشباب (OR 1.48–7.19).' },
              { en: '<strong>Protein C deficiency:</strong> heterozygous 0.2–0.5% (autosomal dominant); homozygous extremely rare. VTE risk ↑<strong>10–15×</strong>, first VTE usually <50 y; can cause <strong>purpura fulminans / DIC</strong>; multi-site arterial thrombosis (stroke, MI, critical limb ischemia).', ar: '<strong>عوز بروتين C:</strong> متغايرة 0.2–0.5% (جسمي سائد)؛ متماثلة نادرة جداً. خطر VTE ↑<strong>10–15×</strong>، وأول VTE غالباً <50 سنة؛ قد يسبّب <strong>فرفرية صاعقة / DIC</strong>؛ وخثار شرياني متعدّد المواقع (سكتة، احتشاء، إقفار طرف حرج).' },
              { en: '<strong>Protein S deficiency:</strong> rare (0.03–0.13%; higher in SE Asians); autosomal dominant, vitamin K–dependent, made in <strong>liver, vascular endothelium, monocytes & megakaryocytes</strong>; cofactor for APC and interacts with TFPI. <strong>~60% bound to C4b-binding protein, 40% free</strong> (free = active anticoagulant). C4b-BP ↑ in inflammation/pregnancy/OCP → less active protein S. >200 PROS1 mutations, 3 subtypes (I = ↓total & free; II = normal level/↓activity; III = normal total/↓free) — <strong>all share the same phenotype</strong>. Linked to COVID-19 hypercoagulability (SARS-CoV-2 papain-like protease cleaves protein S). <strong>Reference-range caveat:</strong> protein S levels are physiologically variable — they run <strong>~15% lower in females</strong> than males and are <strong>lower at birth</strong> (rising with age) — so age/sex-matched ranges and a confirmatory repeat sample matter when interpreting a "low" value.', ar: '<strong>عوز بروتين S:</strong> نادر (0.03–0.13%؛ أعلى بجنوب شرق آسيا)؛ جسمي سائد، معتمِد على فيتامين K، يُصنَع في <strong>الكبد والبطانة الوعائية والوحيدات والخلايا النواءة</strong>؛ عامل مساعد لـ APC ويتفاعل مع TFPI. <strong>~60% مرتبط ببروتين C4b، 40% حرّ</strong> (الحرّ = مضاد التخثّر الفعّال). وC4b-BP ↑ في الالتهاب/الحمل/OCP → بروتين S فعّال أقل. و>200 طفرة PROS1، و3 أنماط فرعية (I = ↓الكلّي والحرّ؛ II = مستوى طبيعي/↓نشاط؛ III = كلّي طبيعي/↓حرّ) — <strong>وكلها بنفس النمط الظاهري</strong>. ومرتبط بفرط تخثّر COVID-19 (بروتياز SARS-CoV-2 يشطر بروتين S). <strong>تنبيه على المجال المرجعي:</strong> مستويات بروتين S متغيّرة فيزيولوجياً — فهي <strong>أخفض بنحو 15% لدى الإناث</strong> منها لدى الذكور و<strong>أخفض عند الولادة</strong> (وترتفع مع التقدّم بالعمر) — لذا تُهمّ المجالات المطابِقة للعمر/الجنس وعيّنة تأكيدية مكرّرة عند تفسير قيمة «منخفضة».' },
              { en: '<strong>Antithrombin deficiency:</strong> rare (0.02–0.2%; autosomal dominant); <strong>most severe</strong>. Homozygous type I likely incompatible with life. VTE risk up to <strong>~50×</strong>; arterial risk weaker. Causes <strong>heparin resistance</strong> (heparin works via AT). Acquired forms: liver disease, DIC, active thrombosis, proteinuria. <strong>Genetics & zygosity nuance:</strong> about <strong>364 SERPINC1 variants</strong> have been catalogued; <strong>homozygous type I</strong> (quantitative) is essentially <strong>incompatible with life</strong>, whereas <strong>homozygous type II</strong> (qualitative/dysfunctional) is survivable but drives <strong>severe VTE</strong>, and the <strong>heterozygous type II</strong> form is comparatively <strong>less virulent</strong>.', ar: '<strong>عوز مضاد الثرومبين:</strong> نادر (0.02–0.2%؛ جسمي سائد)؛ <strong>الأشدّ</strong>. النمط I المتماثل غالباً غير متوافق مع الحياة. خطر VTE حتى <strong>~50×</strong>؛ والشرياني أضعف. ويسبّب <strong>مقاومة الهيبارين</strong> (الهيبارين يعمل عبر AT). والمكتسب: داء كبدي، DIC، خثار فعّال، بيلة بروتينية. <strong>دقائق وراثية وحسب الزيجوتية:</strong> أُحصِي نحو <strong>364 متغايرة في SERPINC1</strong>؛ والنمط <strong>I المتماثل</strong> (الكمّي) غير متوافق مع الحياة عملياً، بينما النمط <strong>II المتماثل</strong> (النوعي/المختلّ وظيفياً) متوافق مع البقيا لكنه يقود إلى <strong>VTE شديد</strong>، أما شكل النمط <strong>II متغاير الزيجوت</strong> فهو <strong>أقلّ شراسة</strong> نسبياً.' }
            ]}
          ]
        },
        {
          type: 'card', hy: '★ متلازمة أضداد الفوسفوليبيد (aPL) — تفصيل',
          title: { en: 'Antiphospholipid (aPL) syndrome', ar: 'متلازمة أضداد الفوسفوليبيد (aPL)' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: 'Autoimmune; <strong>arterial, venous, or small-vessel thrombosis + pregnancy complications</strong> with persistent aPL antibodies (LA, moderate-high titer aCL, or aβ2GPI). Prevalence ~0.05%. Antibodies activate platelets/monocytes/endothelium, upregulate TF, and engage neutrophils & complement.', ar: 'مناعي ذاتي؛ <strong>خثار شرياني أو وريدي أو وعائي صغير + اختلاطات حمل</strong> مع أضداد aPL ثابتة (LA، أو aCL عيار متوسط-عالٍ، أو aβ2GPI). الانتشار ~0.05%. والأضداد تفعّل الصفيحات/الوحيدات/البطانة، وترفع TF، وتُشرِك العَدِلات والمتمّمة.' },
              { en: '<strong>Manifestations:</strong> lower-limb VTE, cerebral arterial thrombosis, microvascular thrombi (skin/eyes/heart/lungs/kidneys); obstetric: recurrent early miscarriage (<10 wk), preterm delivery for severe preeclampsia/placental insufficiency, fetal growth restriction. <strong>Catastrophic aPL</strong> = rapid multi-bed thrombosis → multiorgan failure (triggered by infection/neoplasm/surgery). Also livedo reticularis, thrombocytopenia, valve damage, nephropathy.', ar: '<strong>التظاهرات:</strong> VTE طرفي سفلي، خثار شرياني دماغي، خثرات مجهرية (جلد/عيون/قلب/رئتان/كلى)؛ توليدياً: إجهاض باكر متكرّر (<10 أسابيع)، ولادة باكرة لمقدّمات ارتعاج شديدة/قصور مشيمة، تقييد نمو جنيني. و<strong>aPL الكارثية</strong> = خثار سريع متعدّد الأسرّة → فشل أعضاء متعدّد (يحرّضه إنتان/خباثة/جراحة). وأيضاً زرقة شبكية، نقص صفيحات، أذية صمام، اعتلال كلية.' },
              { en: '<strong>High risk</strong> = persistent LA, double- or triple-positivity (any/all of LA, aCL, aβ2GPI), or persistently high titers. <strong>LA is the strongest predictor</strong> of adverse pregnancy outcomes beyond 12 weeks (PROMISSE). Confirm with repeat testing ≥12 weeks apart (transient elevations from infection/inflammation/pregnancy).', ar: '<strong>الخطر العالي</strong> = LA ثابت، إيجابية مزدوجة أو ثلاثية (أيّ/كل من LA، aCL، aβ2GPI)، أو عيارات عالية ثابتة. و<strong>LA أقوى منبئ</strong> بسوء نتائج الحمل بعد 12 أسبوعاً (PROMISSE). أكّد بإعادة فحص بفارق ≥12 أسبوعاً (ارتفاعات عابرة من إنتان/التهاب/حمل).' }
            ]}
          ]
        },
        {
          type: 'info-box', variant: 'warning', hy: '★ فرط الهوموسيستئين في الدم',
          html: {
            en: '<strong>Hyperhomocysteinemia</strong> (inherited or acquired) → cardio/cerebrovascular & thromboembolic disease via endothelial damage, inflammation, oxidative stress. Commonest genetic cause = <strong>MTHFR</strong> missense (dysregulated folate/homocysteine metabolism); also cystathionine β-synthase deficiency. Acquired: deficiency of <strong>folate, B6, B12</strong>, or chronic disease (HTN, DM, obesity, renal failure, atorvastatin, hypothyroidism). ~5–7% of people have ≥mild elevation (>15 µmol/L). Homocysteine-lowering (folate, B12, B6) only proven beneficial in <strong>homocystinuria</strong>; otherwise controversial; recurrent-VTE data are conflicting.',
            ar: '<strong>فرط الهوموسيستئين</strong> (وراثي أو مكتسب) → داء قلبي/دماغي وعائي وخثاري عبر أذية بطانية والتهاب وإجهاد تأكسدي. وأشيع سبب وراثي = طفرة <strong>MTHFR</strong> (اضطراب استقلاب الفولات/الهوموسيستئين)؛ وأيضاً عوز سيستاثيونين β-سينثاز. والمكتسب: عوز <strong>الفولات، B6، B12</strong>، أو مرض مزمن (ارتفاع ضغط، سكري، بدانة، فشل كلوي، أتورفاستاتين، قصور درق). و~5–7% لديهم ارتفاع ≥خفيف (>15 ميكرومول/ل). وخفض الهوموسيستئين (فولات، B12، B6) مثبت الفائدة فقط في <strong>بيلة الهوموسيستئين</strong>؛ وإلا فمختلَف عليه؛ وبيانات معاودة VTE متضاربة.'
          }
        }
      ]
    },

    /* ===================== 11) الأهبات المكتسبة وHIT ===================== */
    {
      id: 'thrombo-acq',
      title: { en: 'Acquired Thrombophilias & HIT', ar: 'الأهبات المكتسبة وHIT' },
      intro: {
        en: 'Source: Sabiston 22e, Ch.100 — Acquired Risk of Thrombosis (CVD, infection, neoplasia, pregnancy, smoking, obesity, warfarin skin necrosis, HIT).',
        ar: 'المصدر: Sabiston ط22، فصل 100 — الخطر المكتسب للخثار (داء قلبي وعائي، إنتان، خباثة، حمل، تدخين، بدانة، نخر جلدي بالوارفارين، HIT).'
      },
      blocks: [
        {
          type: 'table', hy: '★ عوامل الخطر المكتسبة',
          caption: { en: 'Acquired risk factors for thrombosis', ar: 'عوامل الخطر المكتسبة للخثار' },
          headers: [ { en: 'Factor', ar: 'العامل' }, { en: 'Key mechanism & facts', ar: 'الآلية والحقائق' } ],
          rows: [
            [ { en: 'Cardiovascular disease', ar: 'داء قلبي وعائي' }, { en: '<strong>Atherosclerosis:</strong> plaque rupture/erosion → collagen exposure + high shear → platelet aggregation; TF in macrophages/VSMC builds a platelet-fibrin–rich thrombus. <strong>Atrial fibrillation:</strong> stasis in the left atrial appendage (14–20% have LA thrombi), endothelial microinjury, ↑CRP/IL-6/vWF/fibrinogen/P-selectin → hypercoagulable.', ar: '<strong>التصلّب العصيدي:</strong> تمزّق/تآكل لويحة → كشف كولاجين + قصّ عالٍ → تكدّس صفيحات؛ وTF في البلاعم/VSMC يبني خثرة غنية بالصفيحات والفيبرين. <strong>الرجفان الأذيني:</strong> ركود في الزائدة الأُذَينية اليسرى (left atrial appendage) — وهي ملحق طويل ضيّق للأذين الأيسر (14–20% من المرضى يُكتشَف لديهم خثرة في الأذين الأيسر على TEE/الجراحة/التشريح)، أذية بطانية مجهرية، ↑CRP/IL-6/vWF/فيبرينوجين/P-selectin → فرط تخثّر.' } ],
            [ { en: 'Infection (sepsis, COVID-19)', ar: 'إنتان (تعفّن، COVID-19)' }, { en: '<strong>Thromboinflammation</strong>: platelets adhere <strong>first</strong>, recruit leukocytes, ↑permeability/edema. Platelets secrete inflammatory mediators (<strong>PF4, IL-1, RANTES, β-thromboglobulin, PDGF, CXCL7, MIF, TXA2, serotonin</strong>) and activate complement; receptor–ligand pairs (<strong>PSGL-1, GP1bα–MAC-1, GPIIb/IIIa–MAC-1 via fibrinogen, CD40–CD40L</strong>) bridge platelets to leukocytes. Neutrophils arrive first among leukocytes and release <strong>NETs (NETosis)</strong> — chromatin/histones/granule proteins. NET-DAMPs (<strong>histones</strong>, <strong>calprotectin S100A8/A9</strong>) activate platelets/endothelium/coagulation & impair fibrinolysis. COVID-19 macrothrombosis in 10–30% (even on standard anticoagulation). Same platelet–neutrophil reciprocity drives DVT, sickle cell disease, stroke, ischemia–reperfusion.', ar: '<strong>التهاب-خثاري</strong>: الصفيحات تلتصق <strong>أولاً</strong>، تستقطب الكريات البيض، ↑نفاذية/وذمة. وتُفرز الصفيحات وسائط التهابية (<strong>PF4، IL-1، RANTES، β-ثرومبوغلوبولين، PDGF، CXCL7، MIF، TXA2، سيروتونين</strong>) وتفعّل المتمّمة؛ وأزواج مستقبِل–ربيطة (<strong>PSGL-1، GP1bα–MAC-1، GPIIb/IIIa–MAC-1 عبر الفيبرينوجين، CD40–CD40L</strong>) تجسر الصفيحات بالكريات البيض. والعَدِلات أول الكريات وصولاً وتطلق <strong>NETs (NETosis)</strong> — كروماتين/هستونات/بروتينات حُبيبية. وDAMPs من NET (<strong>هستونات</strong>، <strong>كالبروتكتين S100A8/A9</strong>) تفعّل الصفيحات/البطانة/التخثّر وتُضعف الانحلال. وخثار كبير في COVID-19 بـ 10–30% (حتى على تخثّر قياسي). ونفس تبادلية الصفيحات–العَدِلات تقود DVT وفقر الدم المنجلي والسكتة وأذية الإقفار–الإرواء.' } ],
            [ { en: 'Neoplasia (cancer)', ar: 'خباثة (سرطان)' }, { en: 'Cancer-associated VTE incidence <strong>~3.4%</strong> (vs 0.36% general) — independently worsens survival. Highest risk: <strong>pancreas, stomach, primary brain tumors</strong>. Extra risk: <strong>younger age, distant metastasis, prior VTE, two-agent immunotherapy</strong>. Drivers: tumor TF & TF-bearing extracellular vesicles; <strong>thrombocytosis</strong> (independent VTE risk) with ↑vWF & platelet-activation markers (<strong>P-selectin, soluble CD40 ligand, thrombospondin-1, PF4</strong>); <strong>leukocytosis</strong> (14–30%) — activated monocytes express TF, neutrophil NETs ↑prothrombotic milieu & proteases that degrade <strong>TFPI</strong>; treatment (chemo, kinase/antiangiogenic/immunotherapy); germline SNPs & cancer mutations (STK11, KRAS, CTNNB1, KEAP1, CDKN2B, MET).', ar: 'حدوث VTE المرتبط بالسرطان <strong>~3.4%</strong> (مقابل 0.36% عام) — ويزيد سوء البقيا باستقلالية. الأعلى خطراً: <strong>البنكرياس، المعدة، أورام الدماغ الأولية</strong>. خطر إضافي: <strong>عمر أصغر، نقائل بعيدة، VTE سابق، علاج مناعي ثنائي العامل</strong>. المحرّكات: TF الورمي وحويصلات خارج خلوية حاملة لـ TF؛ <strong>كثرة الصفيحات</strong> (خطر VTE مستقلّ) مع ↑vWF وواسمات تفعيل الصفيحات (<strong>P-selectin، ربيطة CD40 المنحلّة، ثرومبوسبوندين-1، PF4</strong>)؛ و<strong>كثرة الكريات البيض</strong> (14–30%) — الوحيدات المُفعَّلة تعبّر عن TF، وNETs العَدِلات ↑البيئة المُخثِّرة وبروتيازات تحلّل <strong>TFPI</strong>؛ والعلاج (كيماوي، كيناز/مضاد تولّد أوعية/مناعي)؛ وSNPs مُورَّثة وطفرات (STK11, KRAS, CTNNB1, KEAP1, CDKN2B, MET).' } ],
            [ { en: 'Pregnancy', ar: 'الحمل' }, { en: '<strong>4× VTE risk</strong> (conception → 6 weeks postpartum); PE is a leading cause of maternal death (PE ~1.72/1000 deliveries). Estrogen ↑vWF & clotting factors (II, VII, VIII, X, fibrinogen, PAI-1) and ↓anticoagulants (protein S/C, AT); gravid uterus + hormonal vessel-wall changes → stasis. Follows Virchow\'s triad.', ar: '<strong>4× خطر VTE</strong> (من الحمل → 6 أسابيع نفاس)؛ وPE سبب رئيسي لوفيات الأمومة (PE ~1.72/1000 ولادة). الإستروجين ↑vWF وعوامل التخثّر (II, VII, VIII, X، فيبرينوجين، PAI-1) و↓مضادات التخثّر (بروتين S/C، AT)؛ والرحم الحامل + تغيّرات جدار وعائي هرمونية → ركود. يتبع ثالوث فيرشو.' } ],
            [ { en: 'Smoking', ar: 'التدخين' }, { en: 'Independent risk for atherosclerosis & VTE (<strong>HR ~1.38</strong>; similar for PE & DVT, provoked & unprovoked). Nicotine/additives ↑reactive oxygen species, ↓nitric oxide → inflammatory prothrombotic microenvironment, ↑platelet activation.', ar: 'خطر مستقلّ للتصلّب العصيدي وVTE (<strong>HR ~1.38</strong>؛ متشابه لـ PE وDVT، مُحرَّض وغير مُحرَّض). النيكوتين/الإضافات ↑أنواع أكسجين فعّالة، ↓أكسيد النتريك → بيئة التهابية مُخثِّرة، ↑تفعيل صفيحات.' } ],
            [ { en: 'Obesity', ar: 'البدانة' }, { en: 'Independent VTE risk (<strong>~6.2×</strong>). Adipokines: ↑<strong>leptin</strong> (resistance) → proinflammatory endothelium; visceral fat ↑<strong>PAI-1</strong> and ↓<strong>adiponectin</strong> (↑MCP-1 → recruits monocytes → atherosclerosis/arterial thrombosis); hypoxemia from fat-mass hypoperfusion.', ar: 'خطر VTE مستقلّ (<strong>~6.2×</strong>). أديبوكينات: ↑<strong>لبتين</strong> (مقاومة) → بطانة مؤيّدة للالتهاب؛ والدهن الحشوي ↑<strong>PAI-1</strong> و↓<strong>أديبونكتين</strong> (↑MCP-1 → يستقطب وحيدات → تصلّب/خثار شرياني)؛ ونقص أكسجة من نقص تروية الكتلة الدهنية.' } ]
          ]
        },
        {
          type: 'card', highlight: true, hy: '★★ نخر الجلد بالوارفارين',
          title: { en: 'Warfarin-induced skin necrosis', ar: 'نخر الجلد المُحدَث بالوارفارين' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: 'Rare (0.01–0.1%). Mechanism: <strong>protein C falls faster</strong> than the other vitamin K–dependent factors → transient hypercoagulability → microthrombi in cutaneous/subcutaneous venules.', ar: 'نادر (0.01–0.1%). الآلية: <strong>بروتين C يهبط أسرع</strong> من باقي العوامل المعتمِدة على فيتامين K → فرط تخثّر عابر → خثرات مجهرية في وُرَيدات الجلد/تحت الجلد.' },
              { en: 'Highest risk: underlying thrombophilia (especially <strong>protein C deficiency</strong> — top risk; also protein S def, AT III def, FVL, hyperhomocysteinemia), acquired prothrombotic risk, and <strong>no non-VKD anticoagulant pretreatment</strong>. Associated with <strong>higher loading doses</strong>; usually within <strong>first 10 days</strong> (rarely months–years).', ar: 'الأعلى خطراً: أهبة كامنة (خاصة <strong>عوز بروتين C</strong> — الأعلى؛ وأيضاً عوز بروتين S، عوز AT III، FVL، فرط الهوموسيستئين)، خطر مُخثِّر مكتسب، و<strong>عدم تمهيد بمضاد تخثّر غير معتمِد على فيتامين K</strong>. ومرتبط بـ<strong>جرعات تحميل أعلى</strong>؛ وغالباً خلال <strong>أول 10 أيام</strong> (نادراً أشهر–سنوات).' },
              { en: 'Lesions in fat-rich areas: poorly demarcated erythema (preceded by paresthesias) → dermal/SC edema → <strong>hemorrhagic bullae within 24 h = irreversible full-thickness coagulative necrosis</strong>. Diagnosis clinical; protein C/S levels <strong>not</strong> recommended (poor sensitivity/specificity).', ar: 'آفات في مناطق غنية بالدهن: حُمامى سيّئة التحدّد (يسبقها مذل) → وذمة أدمية/تحت جلد → <strong>فقاعات نزفية خلال 24 سا = نخر تخثّري كامل الثخانة لا عكوس</strong>. التشخيص سريري؛ ومستويات بروتين C/S <strong>غير</strong> موصى بها (حساسية/نوعية ضعيفة).' }
            ]}
          ]
        },
        {
          type: 'card', highlight: true, hy: '★★ نقص الصفيحات/الخثار بالهيبارين (HIT)',
          title: { en: 'Heparin-induced thrombocytopenia/thrombosis (HIT)', ar: 'نقص الصفيحات/الخثار بالهيبارين (HIT)' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: 'Incidence: <strong>0.5–1% with UFH</strong>, 0.1–0.5% with LMWH. <strong>Immune</strong> disorder: <strong>IgG antibodies to PF4/heparin</strong> complex → arterial & venous thrombosis (<strong>venous predominates</strong>).', ar: 'الحدوث: <strong>0.5–1% مع UFH</strong>، 0.1–0.5% مع LMWH. اضطراب <strong>مناعي</strong>: <strong>أضداد IgG لمعقّد PF4/الهيبارين</strong> → خثار شرياني ووريدي (<strong>الوريدي هو الغالب</strong>).' },
              { en: 'PF4-H-IgG binds platelets (→activation), monocytes (→TF, thrombin, inflammatory mediators), and neutrophils (→NETs), usually via the <strong>Fc receptor</strong>.', ar: 'معقّد PF4-H-IgG يرتبط بالصفيحات (→تفعيل)، والوحيدات (→TF، ثرومبين، وسائط التهابية)، والعَدِلات (→NETs)، عادةً عبر <strong>مستقبل Fc</strong>.' },
              { en: 'Clinical: platelet drop <strong>>30% from baseline ~5–10 days</strong> after heparin. More common after orthopedic/cardiac surgery & extracorporeal circulation. Presentations: skin necrosis, venous limb gangrene, bilateral adrenal hemorrhage, cerebral vein thrombosis.', ar: 'سريرياً: هبوط الصفيحات <strong>>30% عن الأساس ~5–10 أيام</strong> بعد الهيبارين. أشيع بعد جراحة عظمية/قلبية ودوران خارج جسمي. التظاهرات: نخر جلدي، غنغرينة طرف وريدية، نزف كظري ثنائي، خثار وريد دماغي.' },
              { en: 'Diagnosis: <strong>platelet activation assays</strong> (¹⁴C-serotonin release, aggregation, flow cytometry) = high specificity >95% but lower sensitivity (56–100%); <strong>immunoassays</strong> = high sensitivity, lower specificity (30–70%). <strong>Once confirmed, STOP heparin immediately</strong> and switch to a direct (non-heparin) anticoagulant.', ar: 'التشخيص: <strong>مقايسات تفعيل الصفيحات</strong> (تحرير سيروتونين ¹⁴C، تكدّس، تدفّق خلوي) = نوعية عالية >95% لكن حساسية أقل (56–100%)؛ و<strong>المقايسات المناعية</strong> = حساسية عالية، نوعية أقل (30–70%). و<strong>عند التأكيد، أوقف الهيبارين فوراً</strong> وانتقل إلى مضاد تخثّر مباشر (غير هيبارين).' }
            ]}
          ]
        }
      ]
    },

    /* ===================== 12) تقييم وتدبير الخثار ===================== */
    {
      id: 'thrombo-mgmt',
      title: { en: 'Assessment & Management of the Hypercoagulable State', ar: 'تقييم وتدبير الحالة فرط التخثّرية' },
      intro: {
        en: 'Source: Sabiston 22e, Ch.100 — Assessment & Management (ASH 2023 testing, Caprini RAM, anticoagulation phases, fibrinolytics, special considerations).',
        ar: 'المصدر: Sabiston ط22، فصل 100 — التقييم والتدبير (فحص ASH 2023، Caprini، أطوار التخثّر، الحالّات، اعتبارات خاصة).'
      },
      blocks: [
        {
          type: 'card', hy: '★ متى نشتبه بأهبة وراثية؟',
          title: { en: 'When to suspect inherited thrombophilia', ar: 'متى نشتبه بأهبة وراثية' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: 'VTE at <strong>young age (<50)</strong>, disease in a <strong>first-degree relative</strong>, VTE in <strong>unusual sites</strong>, <strong>idiopathic or recurrent</strong> VTE, or <strong>recurrent miscarriage</strong>.', ar: 'VTE بـ<strong>عمر صغير (<50)</strong>، مرض لدى <strong>قريب من الدرجة الأولى</strong>، VTE في <strong>مواقع غير معتادة</strong>، VTE <strong>مجهول السبب أو متكرّر</strong>، أو <strong>إجهاض متكرّر</strong>.' },
              { en: 'Testing is controversial (risk of <strong>overdiagnosis</strong> → physical/psychological/financial harm). The <strong>2023 ASH guidelines (Middeldorp et al.)</strong> guide testing for the thrombophilias most associated with VTE: FVL, prothrombin G20210A, protein C/S deficiency, antithrombin deficiency, and aPL syndrome. Recommendations are graded <strong>"strong" or "conditional" using the GRADE approach</strong> (Grading of Recommendations Assessment, Development and Evaluation).', ar: 'الفحص مختلَف عليه (خطر <strong>الإفراط بالتشخيص</strong> → أذى جسدي/نفسي/مالي). و<strong>إرشادات ASH 2023 (Middeldorp وزملاؤه)</strong> توجّه الفحص للأهبات الأكثر ارتباطاً بـ VTE: FVL، بروثرومبين G20210A، عوز بروتين C/S، عوز مضاد الثرومبين، ومتلازمة aPL. وتُصنَّف التوصيات <strong>«قوية» أو «مشروطة» وفق منهج GRADE</strong> (تصنيف تقييم التوصيات وتطويرها وتقييمها).' },
              { en: '<strong>Strong recommendation AGAINST</strong> testing the general population before starting OCP. <strong>Conditional</strong> testing in select scenarios (VTE from nonsurgical major transient/hormonal risk; cerebral/splanchnic VTE when stopping anticoagulation; family history of AT/protein C/S deficiency for prophylaxis or to avoid contraceptive/hormonal therapy; pregnant with family history of high-risk thrombophilia; low/intermediate-risk cancer + family history of VTE).', ar: '<strong>توصية قوية ضدّ</strong> فحص عموم الناس قبل بدء OCP. وفحص <strong>مشروط</strong> في سيناريوهات منتقاة (VTE من خطر عابر/هرموني كبير غير جراحي؛ VTE دماغي/حشوي عند إيقاف التخثّر؛ قصة عائلية لعوز AT/بروتين C/S للوقاية أو لتجنّب وسائل منع الحمل/الهرمونات؛ حامل بقصة عائلية لأهبة عالية الخطر؛ سرطان منخفض/متوسط الخطر + قصة عائلية لـ VTE).' }
            ]},
            { type: 'table', hy: '★★ منطق فحص ASH 2023 (جداول 100.5A/B)',
              caption: { en: 'ASH 2023 testing logic — the key principle', ar: 'منطق فحص ASH 2023 — المبدأ الجوهري' },
              headers: [ { en: 'Scenario', ar: 'السيناريو' }, { en: 'Test?', ar: 'نفحص؟' }, { en: 'Implied management', ar: 'التدبير الضمني' } ],
              rows: [
                [ { en: 'Provoked-by-surgery / unprovoked VTE / splanchnic or cerebral VTE continuing anticoagulation', ar: 'VTE مُحرَّض بجراحة / مجهول السبب / حشوي أو دماغي مع استمرار التخثّر' }, { en: 'No', ar: 'لا' }, { en: '<strong>Short-term</strong> anticoagulation (a positive test would not change the plan)', ar: 'تخثّر <strong>قصير الأمد</strong> (الفحص الإيجابي لن يغيّر الخطة)' } ],
                [ { en: 'VTE from a nonsurgical major transient/hormonal factor; VTE provoked by pregnancy or COC; cerebral/splanchnic VTE if otherwise stopping anticoagulation', ar: 'VTE من خطر عابر/هرموني كبير غير جراحي؛ VTE بالحمل أو COC؛ دماغي/حشوي عند نية إيقاف التخثّر' }, { en: 'Yes', ar: 'نعم' }, { en: 'A positive test favors <strong>indefinite</strong> anticoagulation', ar: 'الفحص الإيجابي يرجّح التخثّر <strong>غير محدّد المدّة</strong>' } ],
                [ { en: 'Family hx of high-risk thrombophilia + considering COC/HRT', ar: 'قصة عائلية لأهبة عالية الخطر + نية COC/HRT' }, { en: 'Selective', ar: 'انتقائي' }, { en: 'If positive → <strong>avoid COC/HRT</strong>', ar: 'إن كان إيجابياً → <strong>تجنّب COC/HRT</strong>' } ],
                [ { en: 'Family hx of homozygous FVL / FVL+PGM / antithrombin (or protein C/S) deficiency — guiding pregnancy prophylaxis', ar: 'قصة عائلية لـ FVL متماثل / FVL+PGM / عوز مضاد الثرومبين (أو بروتين C/S) — لتوجيه وقاية الحمل' }, { en: 'Yes', ar: 'نعم' }, { en: 'If positive → start <strong>antepartum/postpartum thromboprophylaxis</strong>', ar: 'إن كان إيجابياً → ابدأ <strong>وقاية خثرية قبل/بعد الولادة</strong>' } ],
                [ { en: '<strong>Unspecified-type</strong> VTE (provoking circumstance not characterized)', ar: 'VTE <strong>غير محدّد النوع</strong> (الظرف المُحرِّض غير موصَّف)' }, { en: 'No', ar: 'لا' }, { en: 'Default to <strong>no testing / short-term</strong> anticoagulation — a result would not reclassify duration', ar: 'الافتراض <strong>عدم الفحص / تخثّر قصير الأمد</strong> — النتيجة لن تُعيد تصنيف المدّة' } ],
                [ { en: 'Ambulatory <strong>cancer</strong> patient on systemic therapy <strong>with a family history of VTE</strong>', ar: 'مريض <strong>سرطان</strong> سيّار على علاج جهازي <strong>مع قصة عائلية لـ VTE</strong>' }, { en: 'Yes', ar: 'نعم' }, { en: 'A positive result supports adding <strong>primary thromboprophylaxis</strong> during therapy', ar: 'النتيجة الإيجابية تدعم إضافة <strong>وقاية خثرية أولية</strong> أثناء العلاج' } ],
                [ { en: 'Pregnancy with a relative carrying a known thrombophilia — <strong>family-degree threshold</strong>', ar: 'حمل مع قريب يحمل أهبة معروفة — <strong>عتبة درجة القرابة</strong>' }, { en: 'Selective', ar: 'انتقائي' }, { en: 'Thresholds differ by timing: a <strong>first-degree</strong> affected relative weighs toward <strong>antepartum</strong> prophylaxis, while a <strong>second-degree</strong> relative may still inform <strong>postpartum</strong> prophylaxis', ar: 'تختلف العتبات بالتوقيت: قريب مصاب من <strong>الدرجة الأولى</strong> يرجّح الوقاية <strong>قبل الولادة</strong>، بينما قريب من <strong>الدرجة الثانية</strong> قد يوجّه الوقاية <strong>بعد الولادة</strong>' } ]
              ]
            }
          ]
        },
        {
          type: 'card', highlight: true, hy: '★★ نموذج تقييم الخطر — Caprini (جدول 100.6)',
          title: { en: 'Caprini Risk Assessment Model (RAM)', ar: 'نموذج Caprini لتقييم الخطر (RAM)' },
          blocks: [
            { type: 'paragraph', html: {
              en: `Validated in >250,000 patients across >100 trials (since 1991). A <strong>dynamic</strong> tool scoring age, medical history (incl. inherited/acquired thrombophilias), personal/family VTE history, and surgery type/length, to predict 30- & 60-day VTE. Points per risk factor range <strong>1–5</strong>.`,
              ar: `مُتحقَّق منه في >250,000 مريض عبر >100 تجربة (منذ 1991). أداة <strong>ديناميكية</strong> تسجّل العمر، القصة المرضية (بما فيها الأهبات الوراثية/المكتسبة)، القصة الشخصية/العائلية لـ VTE، ونوع/طول الجراحة، للتنبّؤ بـ VTE خلال 30 و60 يوماً. والنقاط لكل عامل <strong>1–5</strong>.`
            }},
            { type: 'table',
              caption: { en: 'Selected Caprini risk-factor weights', ar: 'أوزان مختارة لعوامل Caprini' },
              headers: [ { en: 'Points', ar: 'النقاط' }, { en: 'Examples', ar: 'الأمثلة' } ],
              rows: [
                [ '1', { en: 'Age 41–60; minor surgery; BMI >25; bed rest; recent (<1 mo) major surgery/CHF/sepsis/pneumonia; varicose veins/swollen legs; OCP or HRT; pregnancy/postpartum', ar: 'عمر 41–60؛ جراحة صغرى؛ BMI >25؛ راحة سريرية؛ حديثاً (<شهر) جراحة كبرى/قصور قلب/إنتان/ذات رئة؛ دوالٍ/تورّم ساقين؛ OCP أو HRT؛ حمل/نفاس' } ],
                [ '2', { en: 'Age 61–74; major (>45 min)/laparoscopic (>45 min)/arthroscopic surgery; central venous access; bed-confined >72 h; immobilizing cast; present/previous malignancy', ar: 'عمر 61–74؛ جراحة كبرى (>45 د)/تنظيرية (>45 د)/مفصلية تنظيرية؛ وصول وريدي مركزي؛ ملازمة سرير >72 سا؛ جبيرة مثبّتة؛ خباثة حالية/سابقة' } ],
                [ '3', { en: 'Age ≥75; history of DVT/PE; family history of thrombosis; <strong>positive FVL, ↑homocysteine, positive LA, ↑anticardiolipin, HIT</strong>, other thrombophilia; unexplained stillbirth/recurrent abortion', ar: 'عمر ≥75؛ قصة DVT/PE؛ قصة عائلية للخثار؛ <strong>FVL إيجابي، ↑هوموسيستئين، LA إيجابي، ↑أضداد كارديوليبين، HIT</strong>، أهبة أخرى؛ ولادة ميتة مجهولة/إجهاض متكرّر' } ],
                [ '5', { en: 'Elective major lower-extremity arthroplasty; recent (<1 mo) hip/pelvis/leg fracture, stroke, multiple trauma, acute spinal cord injury with paralysis', ar: 'تبديل مفصل طرف سفلي كبير انتقائي؛ حديثاً (<شهر) كسر ورك/حوض/ساق، سكتة، رضّ متعدّد، أذية نخاع شوكي حادة مع شلل' } ]
              ]
            },
            { type: 'table', hy: '★ الوقاية الموصى بها حسب النتيجة',
              caption: { en: 'Recommended prophylaxis by Caprini score', ar: 'الوقاية الموصى بها حسب نتيجة Caprini' },
              headers: [ { en: 'Score (risk)', ar: 'النتيجة (الخطر)' }, { en: 'Management', ar: 'التدبير' } ],
              rows: [
                [ { en: '0–4 (low–moderate)', ar: '0–4 (منخفض–متوسط)' }, { en: 'Early ambulation', ar: 'تمشية باكرة' } ],
                [ { en: '5–8 (high–very high)', ar: '5–8 (عالٍ–عالٍ جداً)' }, { en: 'Early ambulation + intermittent pneumatic compression + <strong>7–10 days anticoagulation</strong>', ar: 'تمشية باكرة + ضغط هوائي متقطّع + <strong>تخثّر 7–10 أيام</strong>' } ],
                [ { en: '>9 (highest)', ar: '>9 (الأعلى)' }, { en: 'Intermittent pneumatic compression + <strong>30 days anticoagulation</strong>', ar: 'ضغط هوائي متقطّع + <strong>تخثّر 30 يوماً</strong>' } ]
              ]
            },
            { type: 'info-box', variant: 'success', html: {
              en: 'Anticoagulation options = UFH or LMWH. <strong>Total joint replacement</strong> differs: score <10 → early ambulation + IPC + <strong>aspirin 30 days</strong>; score >10 → ambulation + IPC + anticoagulation (LMWH/fondaparinux/DOAC) for 30 days.',
              ar: 'خيارات التخثّر = UFH أو LMWH. و<strong>تبديل المفصل الكامل</strong> يختلف: نتيجة <10 → تمشية باكرة + IPC + <strong>أسبرين 30 يوماً</strong>؛ نتيجة >10 → تمشية + IPC + تخثّر (LMWH/فوندابارينوكس/DOAC) لمدة 30 يوماً.'
            }}
          ]
        },
        {
          type: 'card', hy: '★ التدبير الدوائي — مضادات التخثّر',
          title: { en: 'Medical management — anticoagulation phases', ar: 'التدبير الدوائي — أطوار التخثّر' },
          blocks: [
            { type: 'table',
              caption: { en: 'Three phases of VTE anticoagulation', ar: 'أطوار التخثّر الثلاثة في VTE' },
              headers: [ { en: 'Phase', ar: 'الطور' }, { en: 'Details', ar: 'التفاصيل' } ],
              rows: [
                [ { en: 'Initiation', ar: 'البدء' }, { en: 'After diagnosis, lasts <strong>5–21 days</strong>; parenteral or high-dose oral anticoagulation', ar: 'بعد التشخيص، يدوم <strong>5–21 يوماً</strong>؛ تخثّر حقني أو فموي بجرعة عالية' } ],
                [ { en: 'Treatment', ar: 'العلاج' }, { en: 'Complete after <strong>3 months</strong> of standard therapeutic anticoagulation', ar: 'يكتمل بعد <strong>3 أشهر</strong> من التخثّر العلاجي القياسي' } ],
                [ { en: 'Extended', ar: 'الممدّد' }, { en: 'Full or reduced dose for secondary prevention; <strong>no preplanned stop date</strong> (patient-dependent; guided by 2023 ASH for inherited thrombophilia)', ar: 'جرعة كاملة أو مخفّضة للوقاية الثانوية؛ <strong>دون تاريخ إيقاف مُسبق</strong> (حسب المريض؛ موجّه بـ ASH 2023 للأهبة الوراثية)' } ]
              ]
            },
            { type: 'list', style: 'fancy', items: [
              { en: 'Options: parenteral (UFH, LMWH, fondaparinux), DOAC, parenteral→DOAC, or parenteral overlapped with warfarin until <strong>INR 2.0–3.0</strong>. <strong>DOACs are now the recommended treatment for VTE</strong> — including homozygous FVL, combined PGM+FVL, protein C/S deficiency, and antithrombin deficiency/mutation.', ar: 'الخيارات: حقني (UFH، LMWH، فوندابارينوكس)، DOAC، حقني→DOAC، أو حقني متداخل مع وارفارين حتى <strong>INR 2.0–3.0</strong>. و<strong>DOACs هي العلاج الموصى به لـ VTE الآن</strong> — بما فيها FVL متماثل، PGM+FVL مشترك، عوز بروتين C/S، وعوز/طفرة مضاد الثرومبين.' }
            ]}
          ]
        },
        {
          type: 'card', hy: '★★ اعتبارات خاصة في اختيار مضاد التخثّر',
          title: { en: 'Special anticoagulation considerations', ar: 'اعتبارات خاصة في التخثّر' },
          blocks: [
            { type: 'table',
              caption: { en: 'Tailoring therapy', ar: 'تفصيل العلاج' },
              headers: [ { en: 'Situation', ar: 'الحالة' }, { en: 'Preferred approach', ar: 'النهج المفضّل' } ],
              rows: [
                [ { en: 'Pregnancy', ar: 'الحمل' }, { en: '<strong>LMWH</strong> — does not cross placenta; lower HIT & osteoporosis risk. (Warfarin contraindicated.)', ar: '<strong>LMWH</strong> — لا يعبر المشيمة؛ خطر HIT وتخلخل عظم أقل. (الوارفارين مضاد استطباب.)' } ],
                [ { en: 'Cancer-associated VTE', ar: 'VTE مرتبط بالسرطان' }, { en: 'Was LMWH (standard); <strong>now oral Xa inhibitor (apixaban/edoxaban/rivaroxaban) preferred over LMWH</strong> for cancer-associated DVT', ar: 'كان LMWH (المعيار)؛ <strong>الآن مثبّط Xa فموي (أبيكسابان/إيدوكسابان/ريفاروكسابان) مفضّل على LMWH</strong> لـ DVT المرتبط بالسرطان' } ],
                [ { en: 'HIT', ar: 'HIT' }, { en: '<strong>Stop heparin immediately</strong>; start direct parenteral thrombin inhibitor (<strong>bivalirudin/argatroban</strong>) or a DOAC', ar: '<strong>أوقف الهيبارين فوراً</strong>؛ ابدأ مثبّط ثرومبين حقني مباشر (<strong>بيفاليرودين/أرغاتروبان</strong>) أو DOAC' } ],
                [ { en: 'aPL syndrome', ar: 'متلازمة aPL' }, { en: '<strong>Warfarin (first-line), NOT DOAC</strong> (DOAC ↑recurrent thrombosis). INR <strong>2–3</strong>; arterial thrombosis → INR <strong>3–4</strong>. Pregnancy → low-dose aspirin + prophylactic (or therapeutic if prior thrombotic aPL) heparin', ar: '<strong>وارفارين (الخط الأول)، لا DOAC</strong> (DOAC ↑معاودة الخثار). INR <strong>2–3</strong>؛ والخثار الشرياني → INR <strong>3–4</strong>. والحمل → أسبرين منخفض الجرعة + هيبارين وقائي (أو علاجي إن سبق aPL خثري)' } ],
                [ { en: 'Antithrombin deficiency', ar: 'عوز مضاد الثرومبين' }, { en: '<strong>Heparin resistance</strong> (inadequate aPTT despite >35,000 U/day) → use DOAC or give <strong>antithrombin replacement</strong> (restores heparin sensitivity; useful before OR for rapid reversal). Discharge on therapeutic anticoagulation + hematology follow-up', ar: '<strong>مقاومة الهيبارين</strong> (aPTT غير كافٍ رغم >35,000 وحدة/يوم) → استخدم DOAC أو أعطِ <strong>تعويض مضاد الثرومبين</strong> (يُعيد حساسية الهيبارين؛ مفيد قبل العمل للعكس السريع). والخروج على تخثّر علاجي + متابعة دموية' } ],
                [ { en: 'COVID-19', ar: 'COVID-19' }, { en: 'Non-critically ill hospitalized → at least standard-dose (LMWH/UFH); <strong>therapeutic-intensity may be preferred</strong> (↓thromboembolism/death). <strong>Critically ill → standard dose</strong> (not therapeutic). If discharged on anticoagulation: <strong>rivaroxaban 10 mg daily × 35 days</strong>; VTE during COVID → treat 3–6 months', ar: 'غير حرج مُدخَل → جرعة قياسية على الأقل (LMWH/UFH)؛ <strong>قد تُفضَّل الشدّة العلاجية</strong> (↓خثار/وفاة). و<strong>الحرج → جرعة قياسية</strong> (لا علاجية). وإن خرج على تخثّر: <strong>ريفاروكسابان 10 ملغ يومياً × 35 يوماً</strong>؛ وVTE أثناء COVID → عالج 3–6 أشهر' } ],
                [ { en: 'Warfarin skin necrosis', ar: 'نخر الجلد بالوارفارين' }, { en: '<strong>Stop warfarin immediately</strong>; give parenteral anticoagulation + vitamin K and/or FFP; if from protein C deficiency → <strong>protein C concentrate</strong>', ar: '<strong>أوقف الوارفارين فوراً</strong>؛ أعطِ تخثّراً حقنياً + فيتامين K و/أو FFP؛ وإن كان من عوز بروتين C → <strong>مركّز بروتين C</strong>' } ]
              ]
            },
            { type: 'info-box', variant: 'warning', html: {
              en: 'Warfarin requires <strong>bridging with parenteral anticoagulation started 5 days earlier</strong> to mitigate warfarin-induced skin necrosis. It remains first-line oral therapy for patients unable to adhere to a DOAC and for aPL syndrome. Pregnant patients with FVL/PGM/AT deficiency at risk of recurrent loss may benefit from <strong>LMWH/UFH ± aspirin</strong> (no firm guideline).',
              ar: 'الوارفارين يحتاج <strong>جسراً بمضاد تخثّر حقني يُبدأ قبل 5 أيام</strong> للحدّ من النخر الجلدي. ويبقى الخط الفموي الأول لمن لا يلتزم بـ DOAC ولمتلازمة aPL. والحوامل بـ FVL/PGM/عوز AT المعرّضات لمعاودة الفقد قد يستفدن من <strong>LMWH/UFH ± أسبرين</strong> (لا إرشاد قاطع).'
            }}
          ]
        },
        {
          type: 'card', hy: '★ مضادات الصفيحات في التدبير',
          title: { en: 'Medical management — antiplatelets', ar: 'التدبير الدوائي — مضادات الصفيحات' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: 'For primary/secondary prevention of <strong>arterial</strong> disease (ischemic stroke, MI, PAD). Add <strong>aspirin to heparin</strong> in pregnant aPL syndrome.', ar: 'للوقاية الأولية/الثانوية من الداء <strong>الشرياني</strong> (سكتة إقفارية، احتشاء، PAD). وأضِف <strong>الأسبرين إلى الهيبارين</strong> في aPL الحملي.' },
              { en: '<strong>Aspirin:</strong> irreversibly inhibits COX → ↓thromboxane A2; thromboxane recovery needs ~<strong>10 days</strong> (platelet turnover). Recommended (AHA/ASA) as primary CVD prevention if 10-year CV risk >10%. Treatment failure ~12.9% (adherence, absorption, drug interactions, dosing, alternate activation pathways). Among the genetic/pathway contributors, the source specifically names polymorphisms of <strong>COX</strong>, platelet-membrane glycoproteins, <strong>vWF</strong>, and the <strong>P2Y1</strong> receptor gene — the latter opening an ADP-driven platelet-activation route that bypasses thromboxane blockade.', ar: '<strong>الأسبرين:</strong> يثبّط COX لا عكوساً → ↓ثرومبوكسان A2؛ وتعافي الثرومبوكسان يحتاج ~<strong>10 أيام</strong> (تجدّد الصفيحات). وموصى به (AHA/ASA) للوقاية الأولية من CVD إذا خطر القلب 10 سنوات >10%. وفشل العلاج ~12.9% (التزام، امتصاص، تداخلات، جرعة، مسالك تفعيل بديلة). ومن المساهمات الجينية/المسلكية يذكر المصدر تحديداً تعدّدات أشكال <strong>COX</strong> وغليكوبروتينات غشاء الصفيحة و<strong>vWF</strong> وجين مستقبل <strong>P2Y1</strong> — والأخير يفتح طريق تفعيل صفيحي مدفوعاً بـ ADP يتجاوز حصار الثرومبوكسان.' },
              { en: '<strong>Clopidogrel (Plavix):</strong> 2nd-gen thienopyridine; irreversibly inhibits <strong>P2Y12</strong> (a <strong>prodrug</strong> activated by hepatic CYP450 — resistance from CYP polymorphisms). Blocking P2Y12 prevents <strong>ADP-mediated activation of the GPIIb/IIIa complex</strong>, so the activated fibrinogen-binding receptor never forms and platelets cannot cross-link/aggregate. More effective than aspirin (CAPRIE); beneficial added to aspirin in ACS (CURE). ACC/AHA: <strong>no routine genetic testing</strong> (selective only).', ar: '<strong>كلوبيدوغريل (Plavix):</strong> ثيينوبيريدين الجيل الثاني؛ يثبّط <strong>P2Y12</strong> لا عكوساً (<strong>طليعة دواء</strong> تُفعَّل بـ CYP450 الكبدي — المقاومة من تعدّدات CYP). وحصار P2Y12 يمنع <strong>تفعيل معقّد GPIIb/IIIa المعتمِد على ADP</strong>، فلا يتشكّل المستقبِل الرابط للفيبرينوجين ولا تستطيع الصفيحات التشابك/التكدّس. أكثر فعالية من الأسبرين (CAPRIE)؛ ومفيد مع الأسبرين في المتلازمة الإكليلية الحادة (CURE). وACC/AHA: <strong>لا فحص جيني روتيني</strong> (انتقائي فقط).' },
              { en: '<strong>Ticagrelor:</strong> <strong>reversibly</strong> inhibits P2Y12; for atherosclerotic CVD and possibly clopidogrel resistance; has anti-inflammatory effects (↓infection-related death, improved lung function in pneumonia).', ar: '<strong>تيكاغريلور:</strong> يثبّط P2Y12 <strong>عكوساً</strong>؛ للداء العصيدي وربما لمقاومة الكلوبيدوغريل؛ وله آثار مضادة للالتهاب (↓وفيات مرتبطة بالإنتان، تحسّن وظيفة الرئة في ذات الرئة).' },
              { en: 'In <strong>COVID-19</strong>: adding antiplatelet (aspirin or ticagrelor) to therapeutic heparin gave <strong>no thromboembolic benefit</strong> over heparin alone (RECOVERY, ACTIVE-4a).', ar: 'في <strong>COVID-19</strong>: إضافة مضاد صفيحات (أسبرين أو تيكاغريلور) إلى الهيبارين العلاجي <strong>لا تفيد خثارياً</strong> مقارنةً بالهيبارين وحده (RECOVERY، ACTIVE-4a).' }
            ]}
          ]
        },
        {
          type: 'card', highlight: true, hy: '★★ التدبير الجراحي/الوعائي والحالّات',
          title: { en: 'Surgical/endovascular management & fibrinolytics', ar: 'التدبير الجراحي/الوعائي والحالّات' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: 'Choice depends on thrombosis type, location, extent, and hemodynamics. Options: anticoagulation, <strong>surgical embolectomy</strong>, catheter-directed fibrinolysis, percutaneous mechanical/pharmacomechanical thrombectomy, endovascular stenting, or systemic thrombolysis.', ar: 'الاختيار يعتمد على نوع الخثار وموقعه وامتداده والحركية الدموية. الخيارات: تخثّر، <strong>استئصال صمّة جراحي</strong>، حلّ موجّه بالقثطار، استئصال خثرة ميكانيكي/دوائي-ميكانيكي عبر الجلد، دعامات وعائية، أو حلّ جهازي.' },
              { en: '<strong>Fibrinolytics</strong> use plasminogen activators → plasmin → cleave cross-linked fibrin → dissolve clot. <strong>1st-gen (streptokinase, urokinase)</strong> lack fibrin specificity (bind systemic & fibrin-bound plasminogen equally; streptokinase = allergy risk) → limited use. <strong>2nd-gen alteplase</strong> = engineered t-PA → fibrin-specific (less systemic fibrinogen digestion). <strong>3rd-gen (tenecteplase, reteplase)</strong> = modified t-PA, more fibrin-specific, longer half-life (evade PAI-1) → reduced dosing.', ar: '<strong>الحالّات</strong> تستخدم مفعّلات البلازمينوجين → بلازمين → شطر الفيبرين المتشابك → إذابة الخثرة. و<strong>الجيل 1 (ستربتوكيناز، يوروكيناز)</strong> يفتقر لنوعية الفيبرين (يرتبط بالبلازمينوجين الجهازي والمرتبط بالفيبرين بالتساوي؛ والستربتوكيناز = خطر تحسّس) → استخدام محدود. و<strong>ألتيبلاز جيل 2</strong> = t-PA مُهندَس → نوعي للفيبرين (هضم فيبرينوجين جهازي أقل). و<strong>الجيل 3 (تينكتيبلاز، ريتيبلاز)</strong> = t-PA معدّل، أنوع للفيبرين، نصف عمر أطول (يتجنّب PAI-1) → جرعات أقل.' }
            ]},
            { type: 'info-box', variant: 'danger', hy: '★ مضادات استطباب الحالّات الجهازية (مطلقة)',
              html: {
              en: '<strong>Absolute contraindications to systemic fibrinolytics:</strong> active bleeding; prior intracerebral hemorrhage; brain/spinal surgery within the past month; ischemic stroke within the past 3 months; suspected aortic dissection; cerebrovascular disease or CNS neoplasia; recent head trauma with fracture/brain injury; abdominal surgery.',
              ar: '<strong>مضادات استطباب مطلقة للحالّات الجهازية:</strong> نزف فعّال؛ نزف داخل دماغي سابق؛ جراحة دماغ/نخاع خلال الشهر الماضي؛ سكتة إقفارية خلال 3 أشهر؛ اشتباه تسلّخ أبهري؛ داء وعائي دماغي أو ورم جهاز عصبي مركزي؛ رضّ رأس حديث مع كسر/أذية دماغ؛ جراحة بطنية.'
            }}
          ]
        }
      ]
    }
  ],

  /* ===== أهم النقاط (مراجعة سريعة) — 6 فروع ===== */
  keypoints: {
    center: { en: 'Hemostasis & Thrombosis — Key Points', ar: 'الإرقاء والخثار — أهم النقاط' },
    branches: [
      { icon: '⚙️', title: { en: 'Normal hemostasis', ar: 'الإرقاء الطبيعي' }, items: [
        { en: 'Cell-based model: initiation (TF:FVIIa "thrombin spark") → amplification (platelet platform; intrinsic tenase FIXa+FVIIIa) → propagation (mass thrombin; FXIII cross-links fibrin)', ar: 'النموذج الخلوي: بدء (TF:FVIIa «شرارة الثرومبين») → تضخيم (منصة صفيحية؛ تيناز داخلي FIXa+FVIIIa) → انتشار (ثرومبين هائل؛ FXIII يشبّك الفيبرين)' },
        { en: 'Inhibitors: TFPI (+protein S), protein C/S (inactivate FVa/FVIIIa via thrombomodulin), antithrombin (heparin-activated); fibrinolysis via plasmin (t-PA/u-PA)', ar: 'المثبّطات: TFPI (+بروتين S)، بروتين C/S (يعطّلان FVa/FVIIIa عبر الثرومبومودولين)، مضاد الثرومبين (يُفعَّل بالهيبارين)؛ والانحلال بالبلازمين (t-PA/u-PA)' }
      ]},
      { icon: '🧪', title: { en: 'Lab tests', ar: 'الفحوص' }, items: [
        { en: 'PT/INR = extrinsic (warfarin, factors II/VII/IX/X); PTT = intrinsic (heparin, FVIII/IX, hemophilia); ACT = bypass', ar: 'PT/INR = خارجي (وارفارين، عوامل II/VII/IX/X)؛ PTT = داخلي (هيبارين، FVIII/IX، الناعور)؛ ACT = المجازة' },
        { en: 'TEG: R→FFP, K/α→cryo, MA→platelets/DDAVP, LY30→TXA', ar: 'TEG: R→FFP، K/α→راسب قري، MA→صفيحات/DDAVP، LY30→TXA' }
      ]},
      { icon: '🩹', title: { en: 'Bleeding disorders', ar: 'اضطرابات النزف' }, items: [
        { en: 'vWD = most common inherited (type I → DDAVP); Hemophilia A(VIII)/B(IX) X-linked, C(XI) AR', ar: 'vWD = الأشيع وراثياً (النمط I → DDAVP)؛ الناعور A(VIII)/B(IX) مرتبط بـ X، C(XI) جسمي متنحٍّ' },
        { en: 'DIC: ↑PT/PTT, ↓platelets, ↑D-dimer (treat cause); liver → use TEG; uremia → DDAVP/dialysis', ar: 'DIC: ↑PT/PTT، ↓صفيحات، ↑D-dimer (عالج السبب)؛ الكبد → استخدم TEG؛ البولينا → DDAVP/ديال' }
      ]},
      { icon: '🧬', title: { en: 'Thrombophilias', ar: 'الأهبات الخثرية' }, items: [
        { en: 'FVL = most common (APC resistance); prothrombin G20210A = 2nd; antithrombin def = most severe (heparin resistance)', ar: 'FVL = الأشيع (مقاومة APC)؛ بروثرومبين G20210A = الثاني؛ عوز مضاد الثرومبين = الأشدّ (مقاومة هيبارين)' },
        { en: 'aPL syndrome → warfarin (NOT DOAC), INR 2–3; protein C def → warfarin skin necrosis', ar: 'متلازمة aPL → وارفارين (لا DOAC)، INR 2–3؛ وعوز بروتين C → نخر جلدي بالوارفارين' }
      ]},
      { icon: '💊', title: { en: 'Drugs & reversal', ar: 'الأدوية والعكس' }, items: [
        { en: 'Heparin→protamine; warfarin→vit K+PCC; dabigatran→idarucizumab; Xa inhibitors→andexanet alfa/PCC', ar: 'هيبارين→بروتامين؛ وارفارين→فيتامين K+PCC؛ دابيغاتران→إيداروسيزوماب؛ مثبّطات Xa→أنديكسانيت ألفا/PCC' },
        { en: 'Antiplatelets: aspirin stop 7–10 d, clopidogrel 5 d; no specific reversal (give platelets/DDAVP)', ar: 'مضادات الصفيحات: أوقف الأسبرين 7–10 أيام، الكلوبيدوغريل 5 أيام؛ لا عكس نوعي (أعطِ صفيحات/DDAVP)' }
      ]},
      { icon: '🛡️', title: { en: 'VTE & prophylaxis', ar: 'VTE والوقاية' }, items: [
        { en: "Virchow's triad: hypercoagulability + endothelial damage + stasis; Caprini RAM guides prophylaxis", ar: 'ثالوث فيرشو: فرط تخثّر + أذية بطانية + ركود؛ وCaprini يوجّه الوقاية' },
        { en: 'DOACs now first-line for VTE; cancer-VTE → oral Xa inhibitor; pregnancy → LMWH; trauma → 1:1:1 + TXA <3h', ar: 'DOACs الآن الخط الأول لـ VTE؛ سرطان-VTE → مثبّط Xa فموي؛ الحمل → LMWH؛ الرضّ → 1:1:1 + TXA <3 سا' }
      ]}
    ]
  },

  quizMeta: {
    title: 'بنك أسئلة — الإرقاء والخثار',
    intro: 'أسئلة عالية العائد. اختر الإجابة ليظهر التفسير.'
  },
  quiz: [
    {
      type: 'اختيار من متعدد', category: 'الإرقاء الطبيعي',
      q: 'في النموذج المعتمد على الخلية (cell-based)، أي معقّد يُطلِق «شرارة الثرومبين» في طور البدء؟',
      options: ['التيناز الداخلي (FIXa+FVIIIa)', 'معقّد TF:FVIIa (التيناز الخارجي)', 'معقّد البروثرومبيناز على الصفيحة', 'مسلك التماس (FXIIa)'],
      correct: 1,
      exp: 'طور البدء: الأذية تكشف TF تحت البطاني فيتشكّل TF:FVIIa (التيناز الخارجي) على الخلايا الحاملة لـ TF، فيفعّل FX وFIX ويولّد أثر الثرومبين (الشرارة). أما التيناز الداخلي (FIXa+FVIIIa) فيعمل في التضخيم/الانتشار لتوليد ثرومبين واسع.'
    },
    {
      type: 'اختيار من متعدد', category: 'المثبّطات',
      q: 'بروتين C المُفعَّل (مع بروتين S) يُعطّل أيّ عاملين مساعدين؟',
      options: ['FIIa وFXa', 'FVa وFVIIIa', 'FVIIa وTF', 'FXIa وFXIIa'],
      correct: 1,
      exp: 'يُفعَّل بروتين C حين يرتبط الثرومبين بالثرومبومودولين البطاني، ثم يتعاون مع بروتين S لتعطيل FVa وFVIIIa (عاملا البروثرومبيناز والتيناز الداخلي). وعوز بروتين C يؤهّب للخثار وللنخر الجلدي بالوارفارين.'
    },
    {
      type: 'اختيار من متعدد', category: 'اضطرابات النزف',
      q: 'مريض بـ vWD نمط I مقبل على جراحة. أنسب علاج لرفع vWF/FVIII سريعاً:',
      options: ['مركّز vWF/FVIII فقط', 'ديسموبريسين (DDAVP)', 'مركّز العامل IX', 'فيتامين K'],
      correct: 1,
      exp: 'النمط I (نقص كمّي مع vWF وظيفي) يستجيب جيداً لـ DDAVP الذي يطلق vWF البطاني المُصنَّع سابقاً عبر مستقبلات V2. أما النمط III (غياب تامّ) فلا يستجيب لـ DDAVP ويحتاج تعويض vWF/FVIII مباشرةً.'
    },
    {
      type: 'اختيار من متعدد', category: 'اضطرابات النزف',
      q: 'كل ما يلي صحيح عن الناعور C عدا:',
      options: ['عوز العامل XI', 'وراثة جسمية متنحّية', 'مرتبط بالصبغي X مثل A وB', 'أندر من الناعور A وB'],
      correct: 2,
      exp: 'الناعور A (عوز VIII) وB (عوز IX) مرتبطان بالصبغي X. أما الناعور C فهو عوز العامل XI ويُورَّث وراثةً جسمية متنحّية، وهو أندر من A وB.'
    },
    {
      type: 'صح/خطأ', category: 'اضطرابات النزف',
      q: 'في الناعور A المكتسب (AHA) يكون FVIII البشري فعّالاً لأنه يعوّض النقص مباشرةً.',
      options: ['صح', 'خطأ'],
      correct: 1,
      exp: 'خطأ. AHA داء مناعي ذاتي (غالباً المسنّون) بأضداد معدِّلة ضد FVIII، فيكون FVIII البشري غير فعّال؛ ويُستخدم FVIII الخنزيري أو المأشوب، ويُفترَض أن إيميسيزوماب يفيد. وللحالة خطر وفاة مرتفع.'
    },
    {
      type: 'اختيار من متعدد', category: 'النزف المكتسب',
      q: 'مريض تشمّع كبدي يُظهر INR مرتفعاً. وفق توجيه AGA، الأنسب لتقييم حالة الإرقاء قبل الإجراء:',
      options: [
        'نقل FFP بكثرة حتى تطبيع INR',
        'الاعتماد على INR وحده لقرار النقل',
        'استخدام TEG لتقييم شامل لتوجيه النقل',
        'إعطاء بروتامين'
      ],
      correct: 2,
      exp: 'في الداء الكبدي يكون التوازن دقيقاً بين فرط ونقص التخثّر، وINR لا يعكسه جيداً. وتوصي AGA بعدم اعتماد بروتوكولات النقل على INR (النقل الزائد يرفع الضغط البابي ويسبّب فرط حمل)؛ وTEG يعطي صورة أشمل ويقلّل نقل الصفيحات/FFP دون زيادة النزف.'
    },
    {
      type: 'اختيار من متعدد', category: 'المخابر وTEG',
      q: 'على مخطط TEG، ارتفاع قيمة LY30 بوضوح يستدعي إعطاء:',
      options: ['FFP', 'راسب قري (cryoprecipitate)', 'صفيحات', 'حمض الترانيكساميك (TXA)'],
      correct: 3,
      exp: 'LY30 = نسبة انحلال الخثرة بعد 30 دقيقة من MA، وارتفاعه يدلّ على فرط انحلال فيبرين → يُعطى TXA. أما R المطوّل → FFP، وK المطوّل/α المنخفضة → راسب قري، وMA المنخفضة → صفيحات أو DDAVP.'
    },
    {
      type: 'اختيار من متعدد', category: 'المخابر وTEG',
      q: 'تعداد صفيحات منخفض كاذب نتيجة تكتّلها في الأنبوب بوجود EDTA يُسمّى:',
      options: ['نقص الصفيحات المناعي', 'نقص الصفيحات الكاذب (pseudothrombocytopenia)', 'إنهاك الصفيحات', 'HIT'],
      correct: 1,
      exp: 'نقص الصفيحات الكاذب: تكتّل الصفيحات مخبرياً بسبب EDTA أو الراصّات الباردة يعطي تعداداً منخفضاً كاذباً؛ ويُؤكَّد بإعادة الفحص بمضاد تخثّر مختلف أو بحرارة مختلفة.'
    },
    {
      type: 'اختيار من متعدد', category: 'العكس',
      q: 'مريض على دابيغاتران بنزف مهدِّد للحياة. عامل العكس النوعي:',
      options: ['أنديكسانيت ألفا', 'بروتامين', 'إيداروسيزوماب (Praxbind)', 'فيتامين K'],
      correct: 2,
      exp: 'الدابيغاتران مثبّط ثرومبين مباشر، ويُعكَس نوعياً بالإيداروسيزوماب (ضدّ وحيد النسيلة يرتبط بالدابيغاتران). أما أنديكسانيت ألفا (FXa مأشوب) فيعكس مثبّطات Xa، والبروتامين يعكس الهيبارين.'
    },
    {
      type: 'اختيار من متعدد', category: 'العكس',
      q: 'الخط الأول لعكس مضادات فيتامين K (الوارفارين) في النزف الإسعافي:',
      options: [
        'بلازما طازجة مجمّدة (FFP) فقط',
        'مركّز معقّد البروثرومبين (PCC) ± فيتامين K',
        'البروتامين',
        'أنديكسانيت ألفا'
      ],
      correct: 1,
      exp: 'PCC يحوي العوامل المعتمِدة على فيتامين K (II، VII، IX، X + بروتيني C وS)، وهو الخط الأول لعكس VKA الإسعافي: تفاعلات أقل، توفّر أكبر، وحجم أقل من FFP (↓فرط الحمل). ويُعطى معه فيتامين K للتصحيح المستدام.'
    },
    {
      type: 'اختيار من متعدد', category: 'الأهبات الخثرية',
      q: 'أشيع أهبة خثرية وراثية في البيض، وآليتها مقاومة بروتين C المُفعَّل:',
      options: ['طفرة جين البروثرومبين G20210A', 'عامل V لايدن (FVL)', 'عوز مضاد الثرومبين', 'عوز بروتين S'],
      correct: 1,
      exp: 'FVL هو الأشيع وراثياً في البيض: طفرة كسب وظيفة عند الموضع 506 (أرجينين→غلوتامين) تسبّب مقاومة APC (يشطر FV ببطء). الخطر النسبي لـ VTE ~6–8× للمتغايرة و~80× للمتماثلة.'
    },
    {
      type: 'اختيار من متعدد', category: 'الأهبات الخثرية',
      q: 'أيّ عبارة تصف عوز مضاد الثرومبين (antithrombin) بدقّة؟',
      options: [
        'أخفّ الأهبات الخثرية وأقلّها خطراً',
        'الأشدّ، ويسبّب مقاومة الهيبارين',
        'يُعكَس بسهولة بالبروتامين',
        'لا علاقة له بالخثار الوريدي'
      ],
      correct: 1,
      exp: 'عوز مضاد الثرومبين يُعدّ الأشدّ بين الأهبات الوراثية (خطر VTE حتى ~50×)، وبما أن الهيبارين يعمل عبر مضاد الثرومبين فإن هؤلاء المرضى يُظهرون مقاومةً للهيبارين؛ ويُدبَّرون بـ DOAC أو بتعويض مضاد الثرومبين.'
    },
    {
      type: 'اختيار من متعدد', category: 'الأهبات الخثرية',
      q: 'مريض متلازمة أضداد الفوسفوليبيد (aPL) بخثار وريدي. الخيار الدوائي المفضّل:',
      options: [
        'DOAC (ريفاروكسابان)',
        'وارفارين بهدف INR 2–3',
        'أسبرين وحده',
        'لا حاجة لتمييع'
      ],
      correct: 1,
      exp: 'في aPL الخثري يُفضَّل الوارفارين (INR 2–3) وليس DOAC، لأن مرضى aPL على DOAC لديهم خطر أعلى لمعاودة الخثار. وفي الخثار الشرياني يُرفَع الهدف إلى INR 3–4؛ وفي الحمل يُستخدم أسبرين منخفض الجرعة + هيبارين.'
    },
    {
      type: 'اختيار من متعدد', category: 'الأهبات المكتسبة',
      q: 'مريض بعد جراحة عظمية، تلقّى هيبارين، وبعد 7 أيام هبط تعداد صفيحاته >30% مع خثار. التشخيص الأرجح والإجراء:',
      options: [
        'نقص صفيحات تمديدي — استمرّ بالهيبارين',
        'HIT — أوقف الهيبارين فوراً وابدأ مثبّط ثرومبين مباشر',
        'DIC — أعطِ FFP',
        'نقص صفيحات كاذب — أعِد الفحص فقط'
      ],
      correct: 1,
      exp: 'هذه صورة HIT: أضداد IgG لمعقّد PF4/هيبارين تسبّب هبوط صفيحات >30% بعد ~5–10 أيام مع خثار (غالباً وريدي). عند التأكيد يُوقَف الهيبارين فوراً ويُبدأ مثبّط ثرومبين مباشر (بيفاليرودين/أرغاتروبان) أو DOAC.'
    },
    {
      type: 'صح/خطأ', category: 'الأهبات المكتسبة',
      q: 'عوز بروتين C هو أعلى عامل خطر للنخر الجلدي المُحدَث بالوارفارين، بسبب الهبوط السريع لبروتين C في بداية العلاج.',
      options: ['صح', 'خطأ'],
      correct: 0,
      exp: 'صح. بروتين C يهبط أسرع من باقي العوامل المعتمِدة على فيتامين K، فيحدث فرط تخثّر عابر وخثرات مجهرية في وُرَيدات الجلد؛ وعوز بروتين C هو أعلى عامل خطر. ويحدث غالباً في أول 10 أيام، خاصة مع جرعات التحميل العالية.'
    },
    {
      type: 'اختيار من متعدد', category: 'VTE والوقاية',
      q: 'حامل لديها قصة خثار وريدي وتحتاج تمييعاً. الخيار المفضّل:',
      options: ['وارفارين', 'LMWH (هيبارين منخفض الوزن)', 'دابيغاتران', 'ريفاروكسابان'],
      correct: 1,
      exp: 'في الحمل يُفضَّل LMWH لأنه لا يعبر المشيمة وله خطر أقل لـ HIT وتخلخل العظم. والوارفارين مضاد استطباب في الحمل (ماسخ)، وDOACs غير مفضّلة. وتُدبَّر بعض الحالات بـ LMWH/UFH ± أسبرين.'
    },
    {
      type: 'اختيار من متعدد', category: 'VTE والوقاية',
      q: 'المبدأ المتّبع في اعتلال التخثّر الرضّي (TIC) أثناء الإنعاش الباكر:',
      options: [
        'بلّورانيات بكميات كبيرة فقط',
        'نقل متوازن 1:1:1 (بلازما:صفيحات:كريات حمر) + TXA باكراً',
        'كريات حمر معزولة',
        'تأجيل النقل حتى استقرار المخابر'
      ],
      correct: 1,
      exp: 'في TIC يُنقَل 1:1:1 باكراً للحدّ من التمديد وتعويض العوامل (PROPPR: إرقاء أكثر ووفيات نزف أقل مقابل 1:1:2). ويُعطى TXA خلال 3 ساعات من الرضّ (CRASH)، مع تعويض الكالسيوم (سترات الدم المخزّن تخلبه) ومنع الثالوث المميت.'
    },
    {
      type: 'اختيار من متعدد', category: 'تدبير الخثار',
      q: 'كل ما يلي مضاد استطباب مطلق للحالّات الجهازية (fibrinolytics) عدا:',
      options: [
        'نزف فعّال',
        'سكتة إقفارية خلال 3 أشهر',
        'ارتفاع ضغط خفيف مضبوط',
        'اشتباه تسلّخ أبهري'
      ],
      correct: 2,
      exp: 'المضادات المطلقة تشمل: النزف الفعّال، النزف داخل الدماغي السابق، جراحة الدماغ/النخاع خلال شهر، السكتة الإقفارية خلال 3 أشهر، اشتباه التسلّخ الأبهري، ورم/داء الجهاز العصبي المركزي، رضّ الرأس الحديث، والجراحة البطنية. وارتفاع الضغط الخفيف المضبوط ليس مضاداً مطلقاً.'
    },
    {
      type: 'اختيار من متعدد', category: 'المخابر وTEG',
      q: 'مخطط TEG يُظهر ارتفاع LY30 مع انخفاض MA بينما زمنا R وK شبه طبيعيين. النمط الأرجح:',
      options: ['الناعور', 'فرط انحلال الفيبرين الأولي', 'DIC المرحلة 2 (الاستهلاكية)', 'طبيعي تماماً'],
      correct: 1,
      exp: 'فرط الانحلال الأولي: الخثرة تتفكّك أسرع من تشكّلها، فيرتفع LY30 وتنخفض MA بينما يبقى R وK شبه طبيعيين. أما الناعور فيُطيل R، وDIC المرحلة 2 يجعل كل المعايير ناقصة التخثّر (↑R/↑K، ↓MA/↓α).'
    },
    {
      type: 'صح/خطأ', category: 'الأهبات المكتسبة',
      q: 'في الالتهاب-الخثاري (thromboinflammation) للإنتان وCOVID-19، تكون الصفيحات أول مكوّن خلوي يلتصق بالبطانة الملتهبة، ثم تطلق العَدِلات شبكات NETs التي تُعزّز التخثّر.',
      options: ['صح', 'خطأ'],
      correct: 0,
      exp: 'صح. الصفيحات تلتصق أولاً وتستقطب الكريات البيض وتُفرز وسائط (PF4، IL-1، RANTES…)، ثم تصل العَدِلات وتطلق NETs (NETosis). وDAMPs من NET (هستونات، كالبروتكتين S100A8/A9) تفعّل الصفيحات والبطانة والتخثّر وتُضعف الانحلال، فتسبّب خثاراً كبيراً (10–30% في COVID-19 حتى على تخثّر قياسي).'
    }
  ]
};
