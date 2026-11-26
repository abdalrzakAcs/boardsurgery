/* ============================================================
   فصل 25 — انتانات موضع العمل الجراحي (Surgical Site Infections)
   المصدر: Sabiston Textbook of Surgery, 22nd ed., Chapter 25
   المؤلفان: Melissa K. Stewart & Lillian S. Kao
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
      pageTitle: 'انتانات موضع العمل الجراحي (SSI) — البورد الجراحي',
      title: 'انتانات موضع العمل الجراحي (SSI)',
      brand: 'M Y · E X A M S',
      subtitle: 'Surgical Site Infections · Sabiston فصل 25 · Melissa K. Stewart & Lillian S. Kao',
      metaItems: [
        { icon: '📖', text: 'فصل 25' },
        { icon: '🦠', text: 'الجروح والانتانات الجراحية' },
        { icon: '🌐', text: 'إنكليزي ↔ عربي' },
        { icon: '📊', text: '4 جداول' }
      ],
      footer: {
        brand: 'M Y · E X A M S',
        line1: 'منصة تحضير البورد الجراحي',
        line2: 'المصدر: Sabiston Textbook of Surgery, 22nd ed., Ch. 25 — مادة مُعاد صياغتها ثنائية اللغة للأغراض التعليمية'
      }
    },

    tabs: [
      { id: 'intro', icon: '🎯', label: { en: 'Introduction', ar: 'مقدمة' } },
      { id: 'epidemiology', icon: '📊', label: { en: 'Definitions & Epidemiology', ar: 'التعريفات والوبائيات' } },
      { id: 'patient-factors', icon: '🧬', label: { en: 'Patient Factors', ar: 'عوامل المريض' } },
      { id: 'procedure-factors', icon: '🔧', label: { en: 'Procedure Factors', ar: 'عوامل الإجراء' } },
      { id: 'systems', icon: '⚡', label: { en: 'ERAS · Bundles · Safety', ar: 'ERAS والحزم والسلامة' } },
      { id: 'diagnosis', icon: '🩺', label: { en: 'Diagnosis & Treatment', ar: 'التشخيص والعلاج' } },
      { id: 'microbiome', icon: '🦠', label: { en: 'Pathogenesis & Microbiome', ar: 'الإمراض والميكروبيوم' } },
      { id: 'quiz', icon: '📝', label: { en: 'Question Bank', ar: 'بنك الأسئلة' } }
    ],

    keypoints: {
      center: { en: 'Surgical Site Infections (SSI)', ar: 'انتانات موضع العمل الجراحي (SSI)' },
      branches: [
        {
          icon: '📐', title: { en: 'Definition & Classes', ar: 'التعريف والتصنيف' },
          items: [
            { en: 'Infection at/near incision within 30 days (or 90 days if prosthesis implanted)', ar: 'انتان عند الشق أو قربه خلال 30 يوماً (أو 90 يوماً عند زرع مادة بديلة)' },
            { en: '3 classes: superficial incisional · deep incisional · organ/space', ar: 'ثلاثة أصناف: سطحي شقّي · عميق شقّي · عضو/حيز' }
          ]
        },
        {
          icon: '📊', title: { en: 'Epidemiology', ar: 'الوبائيات' },
          items: [
            { en: '0.5%–3% incidence · >110,000/yr in USA · 20% of all HAIs', ar: 'الإصابة 0.5%–3% · أكثر من 110,000 سنوياً في الولايات المتحدة · 20% من كل الانتانات المستشفوية' },
            { en: 'Leading cause of readmission · +9.7 days LOS · +$20,000/admission', ar: 'السبب الأول لإعادة القبول · +9.7 أيام إقامة · +20,000$ لكل قبول' }
          ]
        },
        {
          icon: '🧬', title: { en: 'Patient Factors', ar: 'عوامل المريض' },
          items: [
            { en: 'Obesity · immunosuppression · hyperglycemia', ar: 'البدانة · كبت المناعة · فرط سكر الدم' },
            { en: 'Tobacco · malnutrition · staphylococcal colonization', ar: 'التبغ · سوء التغذية · استعمار المكورات العنقودية' }
          ]
        },
        {
          icon: '🛡️', title: { en: 'Key Prevention', ar: 'أهم الوقاية' },
          items: [
            { en: 'Antibiotic within 60 min, stop at closure · chlorhexidine + alcohol prep', ar: 'صاد خلال 60 دقيقة ويُوقف عند الإغلاق · تحضير بالكلورهيكسيدين + الكحول' },
            { en: 'Clippers (not razor) · normothermia (>36°C) · glucose control', ar: 'المقص لا الشفرة · تطبيع الحرارة (>36°م) · ضبط سكر الدم' }
          ]
        },
        {
          icon: '🩺', title: { en: 'Diagnosis & Treatment', ar: 'التشخيص والعلاج' },
          items: [
            { en: 'Local + systemic signs · CBC, CRP/ESR · US or CT/MRI for deep', ar: 'علامات موضعية وجهازية · تعداد دم، CRP/ESR · إيكو أو CT/MRI للعميق' },
            { en: 'Empiric antibiotics then de-escalate · source control (drainage/debridement)', ar: 'صادات تجريبية ثم تضييق · ضبط المصدر (تصريف/تنضير)' }
          ]
        },
        {
          icon: '🦠', title: { en: 'Microbiome', ar: 'الميكروبيوم' },
          items: [
            { en: 'Trojan horse hypothesis: remote pathogens seed sterile wound', ar: 'فرضية حصان طروادة: ممرضات من موضع بعيد تستوطن جرحاً عقيماً' },
            { en: 'Gut & oral microbiome linked to distant SSI', ar: 'الميكروبيوم المعوي والفموي مرتبط بانتانات بعيدة' }
          ]
        }
      ]
    },

    sections: [
      /* ===================== 1) INTRODUCTION ===================== */
      {
        id: 'intro',
        title: { en: 'Introduction', ar: 'مقدمة' },
        intro: { en: 'Burden, definition, and why SSI prevention is a national priority.', ar: 'العبء والتعريف ولماذا تُعدّ الوقاية من انتان موضع العمل الجراحي أولويةً وطنية.' },
        blocks: [
          {
            type: 'paragraph', hy: '★ تعريف + عبء — عالي العائد',
            html: {
              en: `Surgical site infections (SSIs) are responsible for marked perioperative patient morbidity and mortality as well as increased healthcare utilization and cost. Generically speaking, an SSI refers to an infection related to an operation that occurs at or near an incisional site. SSIs are among the most prevalent of all healthcare-acquired infections, occurring in 0.5% to 3% of patients undergoing surgical procedures, and are the leading cause of readmission to the hospital after surgery.<sup>1,2</sup> It is noted that the presence of an SSI is associated with a twofold to elevenfold increase in the risk of mortality, with 75% of SSI-associated deaths directly attributable to the SSI.<sup>3,4</sup> SSIs are also the most costly of all hospital-acquired infections, with an estimated annual cost of $3.3 billion.<sup>4,5</sup> Given the impact of SSIs on patients and healthcare systems alike, SSI prevention is a high-priority goal. In fact, The Joint Commission includes SSI prevention guidelines as one of its National Patient Safety Goals, and the Centers for Medicare and Medicaid Services require hospitals to report SSI rates, which are publicly disseminated.`,
              ar: `انتانات موضع العمل الجراحي (SSIs) مسؤولةٌ عن نسبةٍ ملحوظة من المراضة والوفيات حول العمل الجراحي، إضافةً إلى زيادة استهلاك الموارد الصحية والتكلفة. وبشكلٍ عام، يشير انتان موضع العمل الجراحي إلى انتانٍ متعلّقٍ بعملٍ جراحي يحدث في موضع الشقّ أو قربه. وتُعدّ هذه الانتانات من أكثر الانتانات المكتسبة في الرعاية الصحية شيوعاً، إذ تحدث لدى 0.5% إلى 3% من المرضى الخاضعين للإجراءات الجراحية، وهي السبب الأول لإعادة القبول إلى المستشفى بعد الجراحة.<sup>1,2</sup> ويُلاحَظ أن وجود انتان موضع العمل الجراحي يترافق مع زيادةٍ في خطر الوفاة تتراوح بين ضعفين وأحد عشر ضعفاً، مع أن 75% من الوفيات المرتبطة به تُعزى إليه مباشرةً.<sup>3,4</sup> كما أنها الأكثر كلفةً بين جميع الانتانات المكتسبة في المستشفى، بتكلفةٍ سنويةٍ مُقدَّرة بـ 3.3 مليار دولار.<sup>4,5</sup> ونظراً لتأثيرها في المرضى والأنظمة الصحية على حدٍّ سواء، فإن الوقاية منها هدفٌ عالي الأولوية. وفي الواقع، تُدرِج اللجنة المشتركة (The Joint Commission) إرشادات الوقاية منها ضمن أهدافها الوطنية لسلامة المرضى، وتشترط مراكز خدمات Medicare وMedicaid على المستشفيات الإبلاغ عن معدلاتها، وهي معدلاتٌ تُنشر علناً.`
            }
          },
          {
            type: 'paragraph',
            html: {
              en: `This chapter reviews epidemiology, pathophysiology, risk factors, preventive strategies, diagnosis, and management of SSIs.`,
              ar: `يستعرض هذا الفصل وبائيات انتانات موضع العمل الجراحي، وآلية إمراضها، وعوامل خطرها، واستراتيجيات الوقاية منها، وتشخيصها، وتدبيرها.`
            }
          }
        ]
      },

      /* ===================== 2) DEFINITIONS & EPIDEMIOLOGY ===================== */
      {
        id: 'epidemiology',
        title: { en: 'Definitions and Epidemiology', ar: 'التعريفات والوبائيات' },
        intro: { en: 'CDC/NSQIP definitions, the three depth classes, diagnostic criteria, and the scale of the problem.', ar: 'تعريفات CDC/NSQIP، والأصناف الثلاثة حسب العمق، ومعايير التشخيص، وحجم المشكلة.' },
        blocks: [
          {
            type: 'paragraph', hy: '★ التعريف والتصنيف — عالي العائد',
            html: {
              en: `The Centers for Disease Control and Prevention (CDC) National Healthcare Safety Network (NHSN) and the National Surgical Quality Improvement Program (NSQIP) provide specific SSI definitions to allow for complete and accurate surveillance and epidemiologic assessment. The CDC definition of an SSI, which is also used by NSQIP, is an infection related to an operative procedure that occurs at or near the surgical incision within 30 days of a procedure, or within 90 days if prosthetic material is implanted at the time of surgery. Both the CDC NHSN and NSQIP classify SSIs into three groups based on the depth or tissue layer involved: superficial incisional, deep incisional, and organ/space deep to the incision. Superficial incisional refers to an infection involving the skin or subcutaneous tissue layers of the incision. Deep incisional infections involve the muscle or connective tissue layers of the incision. Lastly, organs/deep space infection describes an infection underlying the incision that involves tissue deep to the muscle or connective tissue layer that is opened or manipulated during the operative procedure (Fig. 25.1). Broadly summarizing, to be considered a superficial or deep incisional SSI, the site of infection must meet one of the following criteria: exhibit purulence, have positive cultures, or be deliberately opened or aspirated by a practitioner secondary to local signs of infection. To diagnose an organ/deep space infection, the patient must meet one of the following criteria: exhibit purulence from a drain within the organs/deep space, have positive cultures from fluid/tissue within the space, or have evidence of abscess or infection involving the organs/deep space on anatomic, histopathologic, or radiographic examination. Additionally, the infectious process must meet at least one criterion for specific organ/space infection as defined by the NHSN. The granular details outlining the criteria for diagnosis can be found in Table 25.1.<sup>6</sup>`,
              ar: `يوفّر كلٌّ من الشبكة الوطنية لسلامة الرعاية الصحية (NHSN) التابعة لمراكز مكافحة الأمراض والوقاية منها (CDC) والبرنامج الوطني لتحسين جودة الجراحة (NSQIP) تعريفاتٍ محددة لانتان موضع العمل الجراحي بغية إتاحة مراقبةٍ وتقييمٍ وبائيٍّ كاملَين ودقيقَين. وتعريف CDC للانتان — الذي يستخدمه NSQIP أيضاً — هو انتانٌ متعلّقٌ بإجراءٍ جراحي يحدث في موضع الشقّ الجراحي أو قربه خلال 30 يوماً من الإجراء، أو خلال 90 يوماً إذا زُرعت مادةٌ بديلة (صناعية) وقت الجراحة. ويصنّف كلٌّ من CDC NHSN وNSQIP الانتانات إلى ثلاث مجموعات بحسب العمق أو الطبقة النسيجية المُصابة: سطحيٌّ شقّي، وعميقٌ شقّي، وعضو/حيزٌ عميقٌ تحت الشقّ. ويشير السطحي الشقّي إلى انتانٍ يطال طبقتَي الجلد أو النسيج تحت الجلد في الشقّ. أما الانتانات العميقة الشقّية فتُصيب طبقتَي العضل أو النسيج الضامّ في الشقّ. وأخيراً، يصف انتان العضو/الحيز العميق انتاناً أسفل الشقّ يطال نسيجاً عميقاً تحت طبقة العضل أو النسيج الضامّ التي فُتحت أو عُولجت أثناء الإجراء الجراحي (الشكل 25.1). وعلى نحوٍ مُجمل، لاعتبار الانتان سطحياً أو عميقاً شقّياً يجب أن يستوفي موضع الانتان أحد المعايير التالية: وجود قيح، أو زروعٌ إيجابية، أو أن يُفتَح أو يُرشَف عمداً من قِبل ممارسٍ بسبب علاماتٍ موضعية للانتان. ولتشخيص انتان العضو/الحيز العميق، يجب أن يستوفي المريض أحد المعايير التالية: قيحٌ من مِنزحٍ ضمن العضو/الحيز، أو زروعٌ إيجابية من سائلٍ/نسيجٍ ضمن الحيز، أو دليلٌ على خُراجٍ أو انتانٍ يطال العضو/الحيز عبر الفحص التشريحي أو النسيجي المرضي أو الشعاعي. كما يجب أن تستوفي العملية الانتانية معياراً واحداً على الأقل لانتان عضوٍ/حيزٍ محدّد كما يعرّفه NHSN. وتُوجَد التفاصيل الدقيقة لمعايير التشخيص في الجدول 25.1.<sup>6</sup>`
            }
          },
          {
            type: 'info-box', variant: 'default',
            html: {
              en: `<strong>Fig. 25.1 — Anatomic classification of SSI.</strong> From superficial to deep: Skin → Subcutaneous tissue (= <em>superficial incisional SSI</em>) → Deep soft tissue: fascia & muscle (= <em>deep incisional SSI</em>) → Organ/space (= <em>organ/space SSI</em>). (From Young PY, Khadaroo RG. Surgical site infections. Surg Clin North Am. 2014;94:1245-1264.)`,
              ar: `<strong>الشكل 25.1 — التصنيف التشريحي لانتان موضع العمل الجراحي.</strong> من السطح إلى العمق: الجلد ← النسيج تحت الجلد (= <em>انتان سطحي شقّي</em>) ← النسيج الرخو العميق: اللفافة والعضل (= <em>انتان عميق شقّي</em>) ← العضو/الحيز (= <em>انتان عضو/حيز</em>). (عن: Young PY, Khadaroo RG. Surgical site infections. Surg Clin North Am. 2014;94:1245-1264.)`
            }
          },
          {
            type: 'table', hy: '★ معايير التشخيص (CDC/NHSN) — عالي العائد',
            caption: { en: 'TABLE 25.1 — Criteria for Surgical Site Infection (SSI)', ar: 'الجدول 25.1 — معايير انتان موضع العمل الجراحي (SSI)' },
            headers: [
              { en: 'Type', ar: 'النوع' },
              { en: 'Diagnostic criteria', ar: 'المعايير التشخيصية' }
            ],
            rows: [
              [
                { en: 'Superficial Incisional', ar: 'سطحي شقّي' },
                {
                  en: `Date of event within 30 days after the operative procedure (day 1 = OR date). <strong>AND</strong> involves only skin and subcutaneous tissue of the incision. <strong>AND</strong> patient has at least one of:<br>• Purulent drainage from the superficial incision.<br>• Organism(s) identified from an aseptically-obtained specimen from the superficial incision or subcutaneous tissue by a culture or non–culture-based microbiologic testing method performed for clinical diagnosis or treatment.<br>• A superficial incision deliberately opened by a surgeon/physician/designee, and culture or non–culture-based testing is not performed.<br><strong>AND</strong> at least one sign or symptom: localized pain or tenderness, localized swelling, erythema, or heat.<br>• OR diagnosis of a superficial incisional SSI by a physician or designee.`,
                  ar: `تاريخ الحدث خلال 30 يوماً بعد الإجراء (اليوم 1 = يوم غرفة العمليات). <strong>و</strong> يطال الجلد والنسيج تحت الجلد فقط من الشقّ. <strong>و</strong> لدى المريض واحدٌ على الأقل مما يلي:<br>• تصريفٌ قيحي من الشقّ السطحي.<br>• تحديد كائنٍ (أو كائنات) من عيّنةٍ مأخوذةٍ بطريقةٍ معقّمة من الشقّ السطحي أو النسيج تحت الجلد بزرعٍ أو بطريقةٍ مكروبيولوجية غير زرعية تُجرى للتشخيص أو العلاج السريري.<br>• شقٌّ سطحي يُفتَح عمداً من جرّاحٍ/طبيبٍ/مفوَّض، ولم يُجرَ زرعٌ أو اختبارٌ غير زرعي.<br><strong>و</strong> علامةٌ أو عرضٌ واحدٌ على الأقل: ألمٌ أو مضضٌ موضعي، أو تورّمٌ موضعي، أو حُمامى، أو حرارة.<br>• أو تشخيص انتانٍ سطحي شقّي من طبيبٍ أو مفوَّض.`
                }
              ],
              [
                { en: 'Deep Incisional', ar: 'عميق شقّي' },
                {
                  en: `Date of event within 30 (or 90) days after the procedure (day 1 = OR day). <strong>AND</strong> involves deep soft tissues of the incision (e.g., fascial and muscle layers). <strong>AND</strong> at least one of:<br>• Purulent drainage from the deep incision.<br>• A deep incision deliberately opened or aspirated, or that spontaneously dehisces. <strong>AND</strong> organism(s) identified from the deep soft tissues by a culture or non–culture-based method.<br><strong>AND</strong> at least one of: fever (>38°C), localized pain, or tenderness.<br>• OR an abscess or other evidence of infection involving the deep incision detected on gross anatomic, histopathologic, or imaging examination.`,
                  ar: `تاريخ الحدث خلال 30 (أو 90) يوماً بعد الإجراء (اليوم 1 = يوم غرفة العمليات). <strong>و</strong> يطال النسج الرخوة العميقة للشقّ (مثل طبقتَي اللفافة والعضل). <strong>و</strong> واحدٌ على الأقل مما يلي:<br>• تصريفٌ قيحي من الشقّ العميق.<br>• شقٌّ عميق يُفتَح أو يُرشَف عمداً، أو يتفتّق تلقائياً. <strong>و</strong> تحديد كائنٍ (أو كائنات) من النسج الرخوة العميقة بزرعٍ أو بطريقةٍ غير زرعية.<br><strong>و</strong> واحدٌ على الأقل: حُمّى (>38°م)، أو ألمٌ موضعي، أو مضض.<br>• أو خُراجٌ أو دليلٌ آخر على انتانٍ يطال الشقّ العميق يُكتشَف بالفحص التشريحي العياني أو النسيجي المرضي أو التصويري.`
                }
              ],
              [
                { en: 'Organ/Deep Space', ar: 'عضو/حيز عميق' },
                {
                  en: `Date of event within 30 (or 90) days after the procedure (day 1 = OR day). <strong>AND</strong> involves any body part deeper than the fascial/muscle layers that is opened or manipulated during the procedure. <strong>AND</strong> at least one of:<br>• Purulent drainage from a drain placed into the organ/space.<br>• Organism(s) identified from fluid or tissue in the organ/space by a culture or non–culture-based method.<br>• An abscess or other evidence of infection involving the organ/space detected on gross anatomic or histopathologic examination, or imaging test evidence definitive or equivocal for infection.<br><strong>AND</strong> meets at least one criterion for a specific organ/space infection site.`,
                  ar: `تاريخ الحدث خلال 30 (أو 90) يوماً بعد الإجراء (اليوم 1 = يوم غرفة العمليات). <strong>و</strong> يطال أي جزءٍ من الجسم أعمق من طبقتَي اللفافة/العضل يُفتَح أو يُعالَج أثناء الإجراء. <strong>و</strong> واحدٌ على الأقل مما يلي:<br>• تصريفٌ قيحي من مِنزحٍ موضوعٍ ضمن العضو/الحيز.<br>• تحديد كائنٍ (أو كائنات) من سائلٍ أو نسيجٍ في العضو/الحيز بزرعٍ أو بطريقةٍ غير زرعية.<br>• خُراجٌ أو دليلٌ آخر على انتانٍ يطال العضو/الحيز يُكتشَف بالفحص التشريحي العياني أو النسيجي المرضي، أو دليلٌ تصويريٌّ قاطعٌ أو مُلتبسٌ على الانتان.<br><strong>و</strong> يستوفي معياراً واحداً على الأقل لموضع انتان عضوٍ/حيزٍ محدّد.`
                }
              ]
            ]
          },
          {
            type: 'paragraph', hy: '★ أرقام الوبائيات — عالي العائد',
            html: {
              en: `As previously noted, SSIs are a significant source of patient and hospital-system morbidity. Although an incidence rate of 0.5% to 3% may not seem staggering, when accounting for the large number of operations performed annually in the United States, this quickly becomes a burdensome problem. Recent data would estimate that over 110,000 SSIs occur in the United States each year.<sup>7</sup> SSIs account for 20% of all hospital-acquired infections and are responsible for extending hospital length of stay by 9.7 days. This increased length of stay, in conjunction with additional required interventions, increases the cost of hospitalization by $20,000 per admission. This issue and the subsequent need for surveillance and intervention have been recognized by multiple national and international organizations. The CDC published surveillance and prevention guidelines for hospital-acquired infections in 1999, which were reviewed and updated based on recent evidence in 2017.<sup>1,8</sup> Similarly, the World Health Organization (WHO) published international guidelines for the prevention of SSIs in 2016, with updates published in 2018.<sup>9</sup> Additionally, the National Institute for Health and Care Excellence (NICE) published guidelines in 2019 predicated on the prevention and treatment of SSIs.<sup>10</sup> Despite these concerted global efforts to improve the incidence of SSIs, SSIs remain prevalent. In fact, because of their prevalence and importance, SSI data emerged as the leading publicly reported surgical outcome, and SSIs are tied to payment determinations.<sup>11</sup> As outlined earlier, the vital importance of understanding the intricacies of SSIs to allow for the optimization of patient care and the healthcare economy is evident.`,
              ar: `كما أُشير سابقاً، تُعدّ انتانات موضع العمل الجراحي مصدراً مهمّاً للمراضة لدى المريض ولنظام المستشفى. ومع أن معدّل إصابةٍ بين 0.5% و3% قد لا يبدو صادماً، فإنه يصبح مشكلةً مُرهِقة بسرعة عند احتساب العدد الكبير من العمليات التي تُجرى سنوياً في الولايات المتحدة. وتُقدّر البيانات الحديثة حدوث أكثر من 110,000 انتان موضع عمل جراحي في الولايات المتحدة كل عام.<sup>7</sup> وتُشكّل هذه الانتانات 20% من جميع الانتانات المكتسبة في المستشفى، وهي مسؤولةٌ عن إطالة مدة الإقامة في المستشفى بمقدار 9.7 أيام. وهذه الإطالة في مدة الإقامة، إلى جانب التدخلات الإضافية المطلوبة، تزيد كلفة الاستشفاء بمقدار 20,000 دولار لكل قبول. وقد أدركت عدّة منظماتٍ وطنية ودولية هذه المشكلة وما يترتب عليها من حاجةٍ إلى المراقبة والتدخّل. فقد نشرت CDC إرشادات المراقبة والوقاية من الانتانات المكتسبة في المستشفى عام 1999، ثم رُوجعت وحُدّثت بناءً على الأدلة الحديثة عام 2017.<sup>1,8</sup> وبالمثل، نشرت منظمة الصحة العالمية (WHO) إرشاداتٍ دولية للوقاية من هذه الانتانات عام 2016 مع تحديثاتٍ عام 2018.<sup>9</sup> كما نشر المعهد الوطني للتميّز في الصحة والرعاية (NICE) إرشاداتٍ عام 2019 تتعلّق بالوقاية منها وعلاجها.<sup>10</sup> ورغم هذه الجهود العالمية المتضافرة لتحسين معدّل الإصابة، تبقى هذه الانتانات شائعة. بل إنه — بسبب شيوعها وأهميتها — برزت بياناتها كأبرز مُخرَجٍ جراحي يُبلَّغ عنه علناً، وهي مرتبطةٌ بقرارات السداد المالي.<sup>11</sup> وكما أُوضح سابقاً، تتجلّى الأهمية الحيوية لفهم تفاصيل هذه الانتانات بما يتيح تحسين رعاية المريض واقتصاد الرعاية الصحية.`
            }
          }
        ]
      },

      /* ===================== 3) PATIENT-RELATED FACTORS ===================== */
      {
        id: 'patient-factors',
        title: { en: 'Risk Factors — Patient-Related', ar: 'عوامل الخطر — المتعلقة بالمريض' },
        intro: { en: 'Host-specific (intrinsic) factors; many are modifiable before surgery.', ar: 'العوامل الخاصة بالمضيف (الجوهرية)؛ كثيرٌ منها قابلٌ للتعديل قبل الجراحة.' },
        blocks: [
          {
            type: 'paragraph',
            html: {
              en: `Most simply stated, the acquisition of an SSI is dependent on bacterial exposure via an operative incision and the host response to control this bacterial contamination. Although this concept appears straightforward, the actual acquisition of an SSI is quite nuanced and is dependent on many factors, factors both specific to the patient and those related to the operative process.`,
              ar: `بأبسط صياغة، يعتمد اكتساب انتان موضع العمل الجراحي على التعرّض الجرثومي عبر الشقّ الجراحي وعلى استجابة المضيف للسيطرة على هذا التلوّث الجرثومي. ومع أن هذا المفهوم يبدو مباشراً، فإن الاكتساب الفعلي للانتان دقيقٌ ومتشعّب، ويعتمد على عواملَ كثيرة، بعضها خاصٌّ بالمريض وبعضها متعلّقٌ بالعملية الجراحية.`
            }
          },
          {
            type: 'paragraph', hy: '★ عوامل المريض — تعداد عالي العائد',
            html: {
              en: `Many host-specific factors have shown association with SSIs (Table 25.2). Identified factors include obesity, presence of immunosuppression, hyperglycemia, tobacco use, malnutrition, and staphylococcal colonization. Knowledge of these factors is of utmost importance, for many are modifiable.`,
              ar: `أظهرت عواملُ كثيرة خاصة بالمضيف ارتباطاً بانتانات موضع العمل الجراحي (الجدول 25.2). وتشمل العوامل المُحدَّدة: البدانة، ووجود كبتٍ مناعي، وفرط سكر الدم، وتعاطي التبغ، وسوء التغذية، واستعمار المكورات العنقودية. ومعرفة هذه العوامل بالغة الأهمية، إذ إن كثيراً منها قابلٌ للتعديل.`
            }
          },
          {
            type: 'table',
            caption: { en: 'TABLE 25.2 — Patient-Related Factors Associated With SSI', ar: 'الجدول 25.2 — العوامل المتعلقة بالمريض المرتبطة بانتان موضع العمل الجراحي' },
            headers: [{ en: 'Patient-related factors', ar: 'العوامل المتعلقة بالمريض' }],
            rows: [
              [{ en: 'Obesity<sup>12</sup>', ar: 'البدانة<sup>12</sup>' }],
              [{ en: 'Immunosuppression<sup>13,14</sup>', ar: 'كبت المناعة<sup>13,14</sup>' }],
              [{ en: 'Hyperglycemia<sup>15,16</sup>', ar: 'فرط سكر الدم<sup>15,16</sup>' }],
              [{ en: 'Tobacco use<sup>18,19</sup>', ar: 'تعاطي التبغ<sup>18,19</sup>' }],
              [{ en: 'Malnutrition<sup>20–23</sup>', ar: 'سوء التغذية<sup>20–23</sup>' }],
              [{ en: 'Staphylococcal colonization<sup>26</sup>', ar: 'استعمار المكورات العنقودية<sup>26</sup>' }]
            ]
          },
          {
            type: 'subheading', text: { en: 'Obesity', ar: 'البدانة' }
          },
          {
            type: 'paragraph',
            html: {
              en: `Obesity is thought to increase the risk of infection secondary to decreased delivery of oxygen, nutrients, and antibiotics through poorly vascularized adipose tissue. This pathophysiologic concept is clinically revealed in a myriad of studies across a multitude of surgical specialties. The data consistently show that rates of SSIs are positively correlated with increasing body mass index in a nearly dose-dependent fashion.<sup>12</sup> As such, regardless of operation type, it is prudent to discuss the expected effect of obesity on postoperative infectious complications. Further, if the case is elective and the disease pathology will allow, the patient may be better served by attempts at weight optimization before operative intervention.`,
              ar: `يُعتقَد أن البدانة تزيد خطر الانتان بسبب نقص إيصال الأكسجين والمغذّيات والصادات عبر النسيج الشحمي ضعيف التوعية. وقد تجلّى هذا المفهوم الفيزيولوجي المَرَضي سريرياً في عددٍ كبير من الدراسات عبر اختصاصاتٍ جراحية متعددة. وتُظهر البيانات باستمرار أن معدّلات انتان موضع العمل الجراحي ترتبط ارتباطاً طردياً بازدياد مشعر كتلة الجسم بنمطٍ يكاد يكون معتمداً على الجرعة.<sup>12</sup> ولذلك، وبغضّ النظر عن نوع العملية، من الحكمة مناقشة التأثير المتوقَّع للبدانة في المضاعفات الانتانية بعد الجراحة. وعلاوةً على ذلك، إذا كانت الحالة انتخابية وسمحت طبيعة المرض، فقد يكون من الأفضل للمريض محاولة تحسين الوزن قبل التدخل الجراحي.`
            }
          },
          {
            type: 'subheading', text: { en: 'Immunosuppression', ar: 'كبت المناعة' }
          },
          {
            type: 'paragraph',
            html: {
              en: `Immunosuppression is postulated to lead to a dysregulated immune response that diminishes the inflammatory phase of wound healing, thereby inhibiting incisional healing and increasing the risk of infection postoperatively.<sup>13</sup> In the clinical realm, immunocompromised refers to a heterogeneous group of patients, including those with congenital conditions (T- or B-cell defect, macrophage dysfunction) and those with acquired conditions. Acquired conditions encompass the following pathologies: human immunodeficiency virus and acquired immunodeficiency syndrome; hematologic malignancy; and immune conditions, transplantation, or malignancy requiring the assumption of immunomodulatory drugs or chemotherapy. It is also well established that aging leads to immunosuppression secondary to remodeling and immunosenescence. Numerous clinical studies have established that the immunocompromised patient population has an increased risk of SSIs across most specialties.<sup>14</sup> Given the association, it is prudent to weigh and discuss the role of immunosuppression in postoperative infectious complications. Additionally, if the disease pathology will allow, temporarily holding immunomodulating medications in the perioperative period may optimize infectious outcomes.`,
              ar: `يُفترَض أن كبت المناعة يؤدّي إلى استجابةٍ مناعيةٍ مضطربة تُضعِف الطور الالتهابي من التئام الجرح، فتُثبّط التئام الشقّ وتزيد خطر الانتان بعد الجراحة.<sup>13</sup> وفي المجال السريري، يشير «منقوص المناعة» إلى مجموعةٍ غير متجانسة من المرضى، تشمل ذوي الحالات الخِلقية (عيب الخلايا التائية أو البائية، خلل وظيفة البلاعم) وذوي الحالات المكتسَبة. وتشمل الحالات المكتسَبة الأمراض التالية: فيروس العوز المناعي البشري ومتلازمة العوز المناعي المكتسَب؛ والخباثات الدموية؛ والحالات المناعية أو زرع الأعضاء أو الخباثات التي تستلزم تناول أدويةٍ مُعدِّلة للمناعة أو معالجةٍ كيميائية. ومن الراسخ أيضاً أن التقدّم في العمر يؤدّي إلى كبتٍ مناعي بسبب إعادة التشكّل والشيخوخة المناعية. وقد أثبتت دراساتٌ سريرية عديدة أن فئة المرضى منقوصي المناعة لديها خطرٌ متزايد للإصابة عبر معظم الاختصاصات.<sup>14</sup> ونظراً لهذا الارتباط، من الحكمة تقدير ومناقشة دور كبت المناعة في المضاعفات الانتانية بعد الجراحة. وإضافةً إلى ذلك، إذا سمحت طبيعة المرض، فقد يؤدّي الإيقاف المؤقت للأدوية المُعدِّلة للمناعة في الفترة المحيطة بالجراحة إلى تحسين المُخرَجات الانتانية.`
            }
          },
          {
            type: 'subheading', text: { en: 'Hyperglycemia', ar: 'فرط سكر الدم' }
          },
          {
            type: 'paragraph',
            html: {
              en: `Hyperglycemia has been shown to impair the innate immune response, thereby compromising wound healing. Thus, limiting perioperative hyperglycemia, in both diabetics and nondiabetics, is of utmost importance to promote healing and prevent SSI occurrences. Recent literature across a multitude of specialties demonstrates that patients who suffer from intraoperative and postoperative hyperglycemia are more likely to develop SSIs than those with normoglycemia.<sup>15</sup> Additionally, data support that it is more difficult to control perioperative blood glucose levels in diabetic patients who have poor blood glucose control preoperatively.<sup>16</sup> As such, it is likely prudent to optimize glucose management perioperatively to reduce the risk of SSI.`,
              ar: `ثبت أن فرط سكر الدم يُضعِف الاستجابة المناعية الفطرية، فيُعرقِل التئام الجرح. لذا فإن الحدّ من فرط سكر الدم في الفترة المحيطة بالجراحة — لدى السكريين وغير السكريين على حدٍّ سواء — بالغ الأهمية لتعزيز الالتئام والوقاية من حدوث الانتان. وتُبيّن الأبحاث الحديثة عبر اختصاصاتٍ متعددة أن المرضى الذين يعانون فرط سكر الدم أثناء الجراحة وبعدها أكثر عرضةً للإصابة من ذوي سكر الدم السوي.<sup>15</sup> كما تدعم البيانات أن ضبط مستويات سكر الدم في الفترة المحيطة بالجراحة أصعب لدى المرضى السكريين ذوي الضبط السيّئ لسكر الدم قبل الجراحة.<sup>16</sup> ولذلك، يُرجَّح أن من الحكمة تحسين تدبير سكر الدم حول الجراحة للحدّ من خطر الانتان.`
            }
          },
          {
            type: 'subheading', text: { en: 'Tobacco Use', ar: 'تعاطي التبغ' }
          },
          {
            type: 'paragraph',
            html: {
              en: `Tobacco use and abuse are associated with numerous postoperative complications, including SSI. Within the United States, >50 million adults use tobacco products.<sup>17</sup> The nicotine within the tobacco limits blood flow, thereby decreasing nutrient and oxygen delivery to the tissue. Moreover, tobacco limits the inflammatory response and alters collagen metabolism, both of which negatively affect wound healing and increase infection risk. Recent literature across varying surgical specialties confirms previously reported randomized controlled trials (RCTs) and concludes that tobacco use increases the odds of experiencing an SSI.<sup>18</sup> Despite this knowledge, it is unclear what duration of cessation is needed to neutralize the effect of tobacco on SSI. Frequently, 1 month of tobacco abstinence is recommended to mitigate the risk of tobacco use, primarily based on an RCT in 2003 that showed that the rate of SSI in smokers was double the rate of both nonsmokers and smokers who abstained from tobacco use for 4 weeks preoperatively.<sup>19</sup>`,
              ar: `يرتبط تعاطي التبغ وإدمانه بمضاعفاتٍ عديدة بعد الجراحة، ومنها انتان موضع العمل الجراحي. ففي الولايات المتحدة، يستعمل أكثر من 50 مليون بالغٍ منتجات التبغ.<sup>17</sup> والنيكوتين الموجود في التبغ يحدّ من الجريان الدموي، فيقلّل إيصال المغذّيات والأكسجين إلى النسيج. وعلاوةً على ذلك، يحدّ التبغ من الاستجابة الالتهابية ويُغيّر استقلاب الكولاجين، وكلاهما يؤثّر سلباً في التئام الجرح ويزيد خطر الانتان. وتؤكّد الأبحاث الحديثة عبر اختصاصاتٍ جراحية مختلفة ما ورد سابقاً من تجاربَ معشّاة مضبوطة (RCTs)، وتخلص إلى أن تعاطي التبغ يزيد احتمالات التعرّض للانتان.<sup>18</sup> ورغم هذه المعرفة، يبقى من غير الواضح ما هي مدة الإقلاع اللازمة لتحييد تأثير التبغ في الانتان. وكثيراً ما يُوصى بالامتناع عن التبغ لمدة شهرٍ واحد للتخفيف من خطره، استناداً بشكلٍ رئيسي إلى تجربةٍ معشّاة مضبوطة عام 2003 أظهرت أن معدّل الانتان لدى المدخّنين كان ضعف معدّله لدى غير المدخّنين والمدخّنين الذين امتنعوا عن التبغ لمدة 4 أسابيع قبل الجراحة.<sup>19</sup>`
            }
          },
          {
            type: 'subheading', text: { en: 'Malnutrition', ar: 'سوء التغذية' }
          },
          {
            type: 'paragraph',
            html: {
              en: `Malnutrition is also a known risk factor for complications and adverse outcomes after operative intervention, including SSIs. Surgery creates a state of insulin resistance, contributing to both hyperglycemia and protein catabolism. Patients with preoperative malnutrition are ill-equipped to fight catabolism and promote anabolism, a process that is vital to healing.<sup>20</sup> Much has been studied and written in this realm, not only detailing the increased risk of SSIs after operative intervention in malnourished patients but also the ability to improve outcomes in malnourished patients with nutritional intervention.<sup>21–23</sup> Given our knowledge, it is vital that patients are screened for malnutrition and available means are used to address malnutrition preoperatively.`,
              ar: `سوء التغذية أيضاً عامل خطرٍ معروف للمضاعفات والمُخرَجات الضائرة بعد التدخل الجراحي، بما في ذلك انتانات موضع العمل الجراحي. فالجراحة تُحدِث حالةً من مقاومة الأنسولين تُسهِم في فرط سكر الدم وفي هدم البروتين معاً. والمرضى المصابون بسوء تغذيةٍ قبل الجراحة غير مهيَّئين لمقاومة الهدم وتعزيز البناء، وهي عمليةٌ حيوية للالتئام.<sup>20</sup> وقد دُرِس وكُتِب الكثير في هذا المجال، ليس فقط في تفصيل تزايد خطر الانتان بعد التدخل الجراحي لدى مرضى سوء التغذية، بل أيضاً في إمكانية تحسين المُخرَجات لديهم بالتدخل التغذوي.<sup>21–23</sup> وبناءً على ما نعرفه، من الحيوي تحرّي سوء التغذية لدى المرضى واستخدام الوسائل المتاحة لمعالجته قبل الجراحة.`
            }
          },
          {
            type: 'subheading', text: { en: 'Staphylococcal Colonization', ar: 'استعمار المكورات العنقودية' }
          },
          {
            type: 'paragraph',
            html: {
              en: `Staphylococcal colonization before surgery is also thought to increase the risk of SSI, and nearly one-third of the population is colonized with Staphylococcus aureus. When reviewing microbial data, S. aureus is the leading cause of SSIs.<sup>24,25</sup> Many methods have been proposed for decolonization, including various intranasal antimicrobials and skin antiseptic agents. Although the literature is conflicting, decolonization has most convincingly been shown to lower the rates of SSIs caused by gram-positive bacteria in the orthopedic and cardiovascular realms.<sup>26</sup> As such, SSIs may be mitigated by screening and treating staphylococcal colonization in the preoperative time frame.`,
              ar: `يُعتقَد أيضاً أن استعمار المكورات العنقودية قبل الجراحة يزيد خطر الانتان، وأن ما يقارب ثلث السكان مُستعمَرون بالمكورة العنقودية الذهبية (Staphylococcus aureus). وعند مراجعة البيانات الجرثومية، تكون المكورة العنقودية الذهبية السبب الأول لانتانات موضع العمل الجراحي.<sup>24,25</sup> وقد اقتُرحت طرقٌ عديدة لإزالة الاستعمار، منها مضادّاتٌ جرثومية أنفية متنوعة وعواملُ مطهّرة للجلد. ومع تعارض الأدبيات، فإن إزالة الاستعمار أظهرت على نحوٍ أكثر إقناعاً خفضَ معدّلات الانتانات الناجمة عن الجراثيم إيجابية الغرام في مجالَي جراحة العظام والقلب والأوعية.<sup>26</sup> ولذلك، يمكن التخفيف من الانتانات بتحرّي ومعالجة استعمار المكورات العنقودية في الإطار الزمني السابق للجراحة.`
            }
          }
        ]
      },

      /* ===================== 4) PROCEDURE-RELATED FACTORS ===================== */
      {
        id: 'procedure-factors',
        title: { en: 'Risk Factors — Procedure-Related', ar: 'عوامل الخطر — المتعلقة بالإجراء' },
        intro: { en: 'Extrinsic, often modifiable factors — wound class, antibiotics, skin prep, warming, and more.', ar: 'عوامل خارجية كثيرٌ منها قابلٌ للتعديل — تصنيف الجرح، الصادات، تحضير الجلد، التدفئة، وغيرها.' },
        blocks: [
          {
            type: 'paragraph',
            html: {
              en: `Equally important as host factors, many procedure-specific factors have been shown to play a role in the development of SSIs (Table 25.3). Such factors include wound classification, perioperative antibiotics, skin preparation, intraoperative hypothermia, bowel preparation, surgical attire, oxygenation, blood loss or blood transfusion, preoperative hair removal, barrier device use, wound protector use, irrigation, wound closure method, fascial suture choice, and use of closing instrument. Like intrinsic factors, many of the noted extrinsic factors are modifiable and provide opportunities for intervention and subsequent improvement in clinical and economic outcomes.`,
              ar: `بقدر أهمية عوامل المضيف، ثبت أن عواملَ كثيرة خاصة بالإجراء تؤدّي دوراً في نشوء انتانات موضع العمل الجراحي (الجدول 25.3). وتشمل هذه العوامل: تصنيف الجرح، والصادات حول الجراحة، وتحضير الجلد، وانخفاض الحرارة أثناء الجراحة، وتحضير الأمعاء، واللباس الجراحي، والأكسجة، وفقد الدم أو نقله، وإزالة الشعر قبل الجراحة، واستخدام أجهزة الحاجز، واستخدام واقي الجرح، والإرواء (الغسل)، وطريقة إغلاق الجرح، واختيار خيط اللفافة، واستخدام أداة الإغلاق. وعلى غرار العوامل الجوهرية، فإن كثيراً من هذه العوامل الخارجية قابلٌ للتعديل ويُتيح فرصاً للتدخل ثم تحسين المُخرَجات السريرية والاقتصادية.`
            }
          },
          {
            type: 'table',
            caption: { en: 'TABLE 25.3 — Procedure-Related Factors Associated With SSI', ar: 'الجدول 25.3 — العوامل المتعلقة بالإجراء المرتبطة بانتان موضع العمل الجراحي' },
            headers: [{ en: 'Procedure-related factors', ar: 'العوامل المتعلقة بالإجراء' }],
            rows: [
              [{ en: 'Wound classification<sup>8,27</sup>', ar: 'تصنيف الجرح<sup>8,27</sup>' }],
              [{ en: 'Antibiotic prophylaxis<sup>29–32</sup>', ar: 'الصادات الوقائية<sup>29–32</sup>' }],
              [{ en: 'Skin preparation<sup>33</sup>', ar: 'تحضير الجلد<sup>33</sup>' }],
              [{ en: 'Thermoregulation<sup>35–37</sup>', ar: 'تنظيم الحرارة<sup>35–37</sup>' }],
              [{ en: 'Bowel preparation<sup>38,39</sup>', ar: 'تحضير الأمعاء<sup>38,39</sup>' }],
              [{ en: 'Operating room attire<sup>40–43</sup>', ar: 'لباس غرفة العمليات<sup>40–43</sup>' }],
              [{ en: 'Oxygenation<sup>44,45</sup>', ar: 'الأكسجة<sup>44,45</sup>' }],
              [{ en: 'Blood loss/transfusion<sup>46</sup>', ar: 'فقد الدم/نقله<sup>46</sup>' }],
              [{ en: 'Hair removal<sup>47</sup>', ar: 'إزالة الشعر<sup>47</sup>' }],
              [{ en: 'Operative drapes/barriers<sup>48</sup>', ar: 'الحقول/الحواجز الجراحية<sup>48</sup>' }],
              [{ en: 'Wound protectors<sup>49–51</sup>', ar: 'واقيات الجرح<sup>49–51</sup>' }],
              [{ en: 'Wound closure technique, suture, irrigation, tray change, and glove change<sup>53–55</sup>', ar: 'تقنية إغلاق الجرح، والخيط، والإرواء، وتبديل الصينية، وتبديل القفازات<sup>53–55</sup>' }]
            ]
          },
          {
            type: 'subheading', text: { en: 'Wound Classification', ar: 'تصنيف الجرح' }
          },
          {
            type: 'paragraph', hy: '★ تصنيف الجرح ونِسَب الخطر — عالي العائد',
            html: {
              en: `Wound classification refers to the degree of contamination of the surgical wound at the time of the operation. The CDC and NSQIP stratify operative wound contamination into four groups: clean, clean-contaminated, contaminated, and dirty-infected (Table 25.4).<sup>27</sup> The classification of the wound is pertinent because it correlates with the risk of postoperative SSI. Clean wounds confer the lowest risk, approximating 1% to 5%. The risk increases with increasing contamination: clean-contaminated, 3% to 11%; contaminated, 10% to 17%; and dirty-infected, >27%.<sup>8</sup> Interestingly, 70% to 95% of all SSIs are found to be caused by the patient's endogenous flora.<sup>28</sup>`,
              ar: `يشير تصنيف الجرح إلى درجة تلوّث الجرح الجراحي وقت العملية. ويصنّف كلٌّ من CDC وNSQIP تلوّث الجرح الجراحي إلى أربع مجموعات: نظيف، ونظيف-ملوّث، وملوّث، وقذر-مُنتَن (الجدول 25.4).<sup>27</sup> وتصنيف الجرح مهمٌّ لأنه يرتبط بخطر الانتان بعد الجراحة. فالجروح النظيفة تنطوي على أدنى خطر، يقارب 1% إلى 5%. ويزداد الخطر بازدياد التلوّث: نظيف-ملوّث 3% إلى 11%؛ وملوّث 10% إلى 17%؛ وقذر-مُنتَن أكثر من 27%.<sup>8</sup> ومن المثير للاهتمام أن 70% إلى 95% من جميع انتانات موضع العمل الجراحي تنجم عن الجراثيم الداخلية المنشأ لدى المريض نفسه.<sup>28</sup>`
            }
          },
          {
            type: 'table', hy: '★ تصنيف تلوّث الجرح — عالي العائد',
            caption: { en: 'TABLE 25.4 — Operative Wound Contamination Stratification (with approximate SSI risk)', ar: 'الجدول 25.4 — تصنيف تلوّث الجرح الجراحي (مع خطر الانتان التقريبي)' },
            headers: [
              { en: 'Class', ar: 'الصنف' },
              { en: 'Definition', ar: 'التعريف' },
              { en: 'Approx. SSI risk', ar: 'خطر الانتان التقريبي' }
            ],
            rows: [
              [
                { en: 'Clean', ar: 'نظيف' },
                { en: 'Atraumatic; no inflammation or infection encountered; no break in sterile technique; no entry into gastrointestinal, genitourinary, or respiratory tracts.', ar: 'غير رضّي؛ لا التهاب أو انتان يُصادَف؛ لا خرق للتقنية المعقّمة؛ لا دخول إلى السبيل الهضمي أو البولي التناسلي أو التنفسي.' },
                { en: '1%–5%', ar: '1%–5%' }
              ],
              [
                { en: 'Clean-contaminated', ar: 'نظيف-ملوّث' },
                { en: 'Controlled entry into gastrointestinal, genitourinary, or respiratory tracts without unusual contamination.', ar: 'دخولٌ مضبوط إلى السبيل الهضمي أو البولي التناسلي أو التنفسي دون تلوّثٍ غير اعتيادي.' },
                { en: '3%–11%', ar: '3%–11%' }
              ],
              [
                { en: 'Contaminated', ar: 'ملوّث' },
                { en: 'Open, fresh, accidental wounds; major breaks in sterile technique; acute, nonpurulent inflammation encountered.', ar: 'جروحٌ مفتوحة حديثة عَرَضية؛ خروقٌ كبيرة للتقنية المعقّمة؛ التهابٌ حادٌّ غير قيحي يُصادَف.' },
                { en: '10%–17%', ar: '10%–17%' }
              ],
              [
                { en: 'Dirty-infected', ar: 'قذر-مُنتَن' },
                { en: 'Old, traumatic wounds with retained devitalized tissue; existing clinical infection or perforated viscera.', ar: 'جروحٌ رضّية قديمة مع نسيجٍ ميّتٍ محتبَس؛ انتانٌ سريريٌّ قائم أو أحشاءٌ مثقوبة.' },
                { en: '>27%', ar: 'أكثر من 27%' }
              ]
            ]
          },
          {
            type: 'subheading', text: { en: 'Antibiotic Prophylaxis', ar: 'الصادات الوقائية' }
          },
          {
            type: 'paragraph', hy: '★ توقيت وإيقاف الصاد الوقائي — عالي العائد',
            html: {
              en: `Antibiotic prophylaxis is recommended in all SSI prevention guidelines. Such recommendations are supported by a scoping review that showed a decreased risk of SSI across all procedural wound classifications.<sup>29</sup> Antibiotics should be tailored to the skin- and viscus-specific organisms that will be encountered at the time of surgery. Comprehensive guidelines to guide antibiotic selection are provided by many medical and surgical societies, including the Infectious Disease Society of America.<sup>30</sup> Guideline consensus is that antibiotics should be given within 60 minutes of the incision to optimize the concentration of the antibiotic within the tissue. Multiple studies have evaluated further narrowing the antibiotics window, but none has found a significant advantage to early or late antibiotic prophylaxis.<sup>31</sup> Additionally, it is recommended that antibiotic dosing be weight based and redosed at appropriate intervals to maximize effect. Guidelines globally recommend cessation of antibiotic prophylaxis when the wound is closed, which is primarily based on literature suggesting that additional doses of antibiotics do not mitigate SSI risk but do increase the risk of adverse events from antimicrobial therapy.<sup>32</sup>`,
              ar: `يُوصى بالصادات الوقائية في جميع إرشادات الوقاية من انتان موضع العمل الجراحي. وتدعم هذه التوصيات مراجعةٌ استطلاعية أظهرت انخفاض خطر الانتان عبر جميع تصنيفات تلوّث الجرح.<sup>29</sup> وينبغي تكييف الصادات بحسب الكائنات الخاصة بالجلد والأحشاء التي ستُصادَف وقت الجراحة. وتوفّر جمعياتٌ طبية وجراحية عديدة — منها الجمعية الأمريكية للأمراض الانتانية (IDSA) — إرشاداتٍ شاملة لتوجيه اختيار الصاد.<sup>30</sup> والإجماع في الإرشادات هو إعطاء الصادات خلال 60 دقيقة من الشقّ لتحقيق التركيز الأمثل للصاد ضمن النسيج. وقد قيّمت دراساتٌ متعددة تضييق نافذة إعطاء الصاد أكثر، لكن أياً منها لم يجد فائدةً معتبرة للإعطاء المبكّر أو المتأخّر.<sup>31</sup> كما يُوصى بأن تكون جرعة الصاد محسوبةً على الوزن وأن تُعاد بفواصلَ مناسبة لتعظيم التأثير. وتوصي الإرشادات عالمياً بإيقاف الصاد الوقائي عند إغلاق الجرح، استناداً بشكلٍ رئيسي إلى أدبياتٍ تشير إلى أن الجرعات الإضافية من الصادات لا تخفّف خطر الانتان بل تزيد خطر الأحداث الضائرة من المعالجة بمضادّات الجراثيم.<sup>32</sup>`
            }
          },
          {
            type: 'subheading', text: { en: 'Skin Preparation', ar: 'تحضير الجلد' }
          },
          {
            type: 'paragraph', hy: '★ كلورهيكسيدين + كحول — عالي العائد',
            html: {
              en: `Preparation of the skin overlying the operative site has also shown importance in limiting SSIs. Topical alcohol is favorable, given that it is highly bactericidal. Its activity, however, is limited in duration. As such, it is recommended that a combination of alcohol plus another antiseptic be used for operative site antisepsis. The two options that presently exist are chlorhexidine gluconate and povidone-iodine. Recent substantial evidence indicates that the risk of SSI is decreased when the surgical site is prepared with chlorhexidine gluconate rather than povidone-iodine.<sup>33</sup> As such, it is now standard that chlorhexidine + alcohol preparation be used for surgical site antisepsis unless contraindicated based on allergy, open skin, or exposed mucosa within the surgical site.`,
              ar: `أظهر تحضير الجلد المُغطّي لموضع العمل أهميةً أيضاً في الحدّ من الانتانات. والكحول الموضعي مُفضَّل لأنه قاتلٌ للجراثيم بقوة، غير أن فعاليته محدودة المدة. ولذلك يُوصى باستخدام مزيجٍ من الكحول مع مطهّرٍ آخر لتطهير موضع العمل. والخياران المتاحان حالياً هما غلوكونات الكلورهيكسيدين والبوفيدون-يود. وتشير أدلةٌ حديثة قوية إلى أن خطر الانتان ينخفض حين يُحضَّر الموضع الجراحي بغلوكونات الكلورهيكسيدين بدلاً من البوفيدون-يود.<sup>33</sup> ولذلك صار من المعياري استخدام تحضير الكلورهيكسيدين + الكحول لتطهير الموضع الجراحي ما لم يكن مضاد استطباب بسبب التحسّس، أو الجلد المفتوح، أو المخاطية المكشوفة ضمن الموضع الجراحي.`
            }
          },
          {
            type: 'subheading', text: { en: 'Thermoregulation', ar: 'تنظيم الحرارة' }
          },
          {
            type: 'paragraph', hy: '★ انخفاض الحرارة (<36°م) — عالي العائد',
            html: {
              en: `Intraoperative thermoregulation, specifically, prevention of hypothermia, has also long been implicated in SSI acquisition. It is thought that perioperative hypothermia results in vasoconstriction at the local tissue level, resulting in impaired tissue perfusion and decreased immune and inflammatory activity.<sup>34</sup> Studies across multiple surgical specialties have shown variable results in this realm. However, a recent meta-analysis showed that hypothermia, defined as temperature <36°C, is associated with an increase in SSIs.<sup>35</sup> Thus, further investigation has been ongoing regarding the best means to attain normothermia. Prewarming—that is, the act of using warming devices in the preoperative realm—shows promise in reduction of SSI.<sup>36</sup> The ideal methodology for intraoperative warming has also been studied. A recent systematic review and meta-analysis concludes that forced-air warming systems outperformed passive insulation. Further, an underbody forced-air warming system outperformed upper body and lower body forced-air warming systems.<sup>37</sup>`,
              ar: `لطالما اتُّهِم تنظيم الحرارة أثناء الجراحة — وتحديداً منع انخفاض الحرارة — في اكتساب الانتان. ويُعتقَد أن انخفاض الحرارة حول الجراحة يؤدّي إلى تقبّضٍ وعائي على مستوى النسيج الموضعي، فينتج عنه ضعف إرواء النسيج ونقص النشاط المناعي والالتهابي.<sup>34</sup> وقد أظهرت دراساتٌ عبر اختصاصاتٍ جراحية متعددة نتائج متباينة في هذا المجال. لكن تحليلاً تلوياً حديثاً أظهر أن انخفاض الحرارة — المُعرَّف بأنه حرارةٌ أقل من 36°م — يترافق مع زيادة الانتانات.<sup>35</sup> ولذلك تستمر الأبحاث بشأن أفضل وسيلةٍ لبلوغ الحرارة الطبيعية. ويُظهِر التدفئة المسبقة — أي استخدام أجهزة التدفئة في المرحلة السابقة للجراحة — وعداً في خفض الانتان.<sup>36</sup> كما دُرِست المنهجية المثلى للتدفئة أثناء الجراحة. ويخلص تحليلٌ منهجي وتلوي حديث إلى أن أنظمة التدفئة بالهواء المدفوع تفوّقت على العزل السلبي. وعلاوةً على ذلك، تفوّق نظام التدفئة بالهواء المدفوع أسفل الجسم على أنظمة التدفئة بالهواء المدفوع للجزء العلوي والسفلي من الجسم.<sup>37</sup>`
            }
          },
          {
            type: 'subheading', text: { en: 'Bowel Preparation', ar: 'تحضير الأمعاء' }
          },
          {
            type: 'paragraph',
            html: {
              en: `Bowel preparation in elective colorectal surgery has also been thoroughly questioned and studied. Although the data are mixed, recent large studies have shown its value. As such, many surgical society clinical guidelines recommend the use of bowel preparation when colorectal intervention is planned. Data would suggest that combining mechanical and enteral antibiotic bowel preparation results in fewer SSIs in comparison with no bowel preparation. Interestingly, mechanical bowel preparation alone has been shown to increase SSI.<sup>38</sup> On the contrary, enteral antibiotic bowel preparation alone is protective against SSI.<sup>39</sup> In sum, it seems that enteral antibiotic prophylaxis ± mechanical bowel preparation offers benefit to colorectal surgery patients in regard to postoperative infection risk.`,
              ar: `خضع تحضير الأمعاء في جراحة القولون والمستقيم الانتخابية أيضاً للتساؤل والدراسة المستفيضة. ومع تباين البيانات، أظهرت دراساتٌ حديثة كبيرة قيمته. ولذلك توصي إرشاداتٌ سريرية لجمعياتٍ جراحية عديدة باستخدام تحضير الأمعاء عند التخطيط لتدخّل قولوني مستقيمي. وتشير البيانات إلى أن الجمع بين تحضير الأمعاء الميكانيكي والصاد المعوي يؤدّي إلى انتاناتٍ أقل مقارنةً بعدم التحضير. ومن المثير للاهتمام أن تحضير الأمعاء الميكانيكي وحده ثبت أنه يزيد الانتان.<sup>38</sup> وعلى النقيض، فإن تحضير الأمعاء بالصاد المعوي وحده واقٍ من الانتان.<sup>39</sup> وخلاصةً، يبدو أن الصاد المعوي الوقائي ± التحضير الميكانيكي للأمعاء يقدّم فائدةً لمرضى جراحة القولون والمستقيم من حيث خطر الانتان بعد الجراحة.`
            }
          },
          {
            type: 'subheading', text: { en: 'Surgical Attire', ar: 'اللباس الجراحي' }
          },
          {
            type: 'paragraph',
            html: {
              en: `The attire of the surgeon and accompanying medical staff within the operating room has long been thought to not only provide safety to the staff but also play an active role in operating room sterility and patient infectious outcomes. Surgical attire (e.g., scrub, surgical cap, beard cover) is felt to provide a barrier to microorganisms shed from healthcare workers' skin and hair, thereby protecting the patient from exogenous contamination and possible infection. Despite this long-held belief, there are limited data to support this argument. The Association of Perioperative Registered Nurses (AORN) Guidelines for Perioperative Practice outline recommendations for surgical attire. Notably, the Occupational Safety and Health Administration requires that grossly contaminated scrubs be removed immediately or as soon as possible and replaced with clean attire.<sup>40</sup> It is further recommended that reusable surgical attire be laundered within the healthcare facility to ensure the optimal temperature (>140°C) is met to kill many pathogenic organisms. Also of interest, the AORN conditionally recommends use of arm coverage when performing preoperative skin antisepsis. Although there is no evidence that associates SSIs with bare arms during skin antisepsis, there is evidence that squames shed from skin are aerosolized and settle on operative surfaces. As such, it is hypothesized that wearing long sleeves during high-risk tasks, such as skin antisepsis, may mitigate shedding and transfer of contamination.<sup>41</sup> Lastly, the AORN recommends that personnel cover the scalp, hair, and beard while in the operating room because moderate-quality data suggest hair carries bacteria. No recommendation regarding the type of head covers to be worn is given because no evidence indicates that the type of head covering or extent of hair covered is associated with SSIs.<sup>42,43</sup>`,
              ar: `لطالما اعتُقِد أن لباس الجرّاح والطاقم الطبي المرافق داخل غرفة العمليات لا يوفّر السلامة للطاقم فحسب، بل يؤدّي أيضاً دوراً فعّالاً في عقامة غرفة العمليات والمُخرَجات الانتانية للمريض. ويُعتقَد أن اللباس الجراحي (مثل الرداء الجراحي، والقبعة الجراحية، وغطاء اللحية) يوفّر حاجزاً أمام الكائنات الدقيقة المتساقطة من جلد العاملين الصحيين وشعرهم، فيحمي المريض من التلوّث الخارجي المنشأ والانتان المحتمل. ورغم هذا الاعتقاد القديم، فإن البيانات الداعمة لهذه الحجّة محدودة. وتُحدِّد إرشادات جمعية ممرضات الفترة المحيطة بالجراحة المسجَّلات (AORN) للممارسة المحيطة بالجراحة توصياتٍ بشأن اللباس الجراحي. والجدير بالذكر أن إدارة السلامة والصحة المهنية تشترط إزالة الأردية الملوّثة بشدة فوراً أو في أقرب وقتٍ ممكن واستبدالها بلباسٍ نظيف.<sup>40</sup> ويُوصى كذلك بغسل اللباس الجراحي القابل لإعادة الاستخدام ضمن المنشأة الصحية لضمان بلوغ الحرارة المثلى (أكثر من 140°م) لقتل كثيرٍ من الكائنات الممرضة. ومن المثير للاهتمام أيضاً أن AORN توصي بشكلٍ مشروط باستخدام تغطية الذراعَين عند إجراء تطهير الجلد قبل الجراحة. ومع أنه لا يوجد دليلٌ يربط الانتانات بالذراعَين العاريتَين أثناء تطهير الجلد، فهناك دليلٌ على أن القُشيرات المتساقطة من الجلد تتطاير وتستقرّ على الأسطح الجراحية. ولذلك يُفترَض أن ارتداء الأكمام الطويلة أثناء المهام عالية الخطورة، كتطهير الجلد، قد يخفّف من التساقط ونقل التلوّث.<sup>41</sup> وأخيراً، توصي AORN بأن يغطّي الأفراد فروة الرأس والشعر واللحية أثناء وجودهم في غرفة العمليات لأن بياناتٍ متوسطة الجودة تشير إلى أن الشعر يحمل جراثيم. ولا تُقدَّم توصيةٌ بشأن نوع أغطية الرأس لأنه لا يوجد دليلٌ يشير إلى أن نوع غطاء الرأس أو مقدار الشعر المُغطّى مرتبطٌ بالانتانات.<sup>42,43</sup>`
            }
          },
          {
            type: 'subheading', text: { en: 'Oxygenation', ar: 'الأكسجة' }
          },
          {
            type: 'paragraph',
            html: {
              en: `Surgical wounds are known to be poorly oxygenated, and low oxygen tension has been shown to be associated with SSI. Use of perioperative hyperoxia as a means to increase oxygen delivery and oxygen tension has been thoroughly studied. Hyperoxia has been broadly defined as 0.80 FiO2. The data regarding the efficacy of hyperoxia on surgical infectious outcomes have been mixed; however, the most recent data suggest a protective effect of hyperoxia on SSIs in patients undergoing general anesthesia with tracheal intubation.<sup>44</sup> Importantly, the safety of hyperoxia has been studied, with the conclusion that use of hyperoxia is safe.<sup>45</sup> Based on its safety and likely contribution to SSI mitigation, current WHO and CDC guidelines support its use.<sup>1,9</sup>`,
              ar: `من المعروف أن الجروح الجراحية ضعيفة الأكسجة، وقد ثبت أن انخفاض توتر الأكسجين يترافق مع الانتان. وقد دُرِس استخدام فرط الأكسجة حول الجراحة كوسيلةٍ لزيادة إيصال الأكسجين وتوتره دراسةً مستفيضة. ويُعرَّف فرط الأكسجة عموماً بأنه FiO2 يساوي 0.80. وكانت البيانات بشأن فعالية فرط الأكسجة في المُخرَجات الانتانية الجراحية متباينة؛ غير أن أحدث البيانات تشير إلى تأثيرٍ وقائي لفرط الأكسجة من الانتانات لدى المرضى الخاضعين للتخدير العام مع التنبيب الرغامي.<sup>44</sup> والمهمّ أن سلامة فرط الأكسجة دُرِست، وكانت الخلاصة أن استخدامه آمن.<sup>45</sup> وبناءً على سلامته وإسهامه المرجَّح في التخفيف من الانتان، تدعم إرشادات WHO وCDC الحالية استخدامه.<sup>1,9</sup>`
            }
          },
          {
            type: 'subheading', text: { en: 'Blood Loss and Transfusion', ar: 'فقد الدم ونقله' }
          },
          {
            type: 'paragraph',
            html: {
              en: `Blood loss and need for allogenic blood product transfusion are also associated with SSI. Intraoperative blood loss without consideration of transfusion has shown an association with increased surgical infection risk. It is postulated that blood loss leads to an increased risk of infection secondary to loss of circulating antibiotics within the serum, which become even further diluted by subsequent volume and blood product resuscitation. Perioperative transfusions are also thought to play a role in postoperative infections secondary to immunomodulating effects. Clinical data would support these conclusions. Data reveal that red blood cell (RBC) transfusion is associated with increased risk of SSI in a dose-response relationship, with escalating risk of SSI with increasing transfusion need.<sup>46</sup> This knowledge undoubtedly informs perioperative care of patients and expectations regarding risk of SSI.`,
              ar: `يرتبط فقد الدم والحاجة إلى نقل منتجات الدم المُغايِرة (الخيفية) بالانتان أيضاً. وقد أظهر فقد الدم أثناء الجراحة — بمعزلٍ عن النقل — ارتباطاً بزيادة خطر الانتان الجراحي. ويُفترَض أن فقد الدم يؤدّي إلى زيادة خطر الانتان بسبب فقد الصادات الجائلة في المصل، التي تزداد تمدّداً (تخفيفاً) بالإنعاش اللاحق بالسوائل ومنتجات الدم. ويُعتقَد أيضاً أن عمليات النقل حول الجراحة تؤدّي دوراً في الانتانات بعد الجراحة بسبب تأثيراتها المُعدِّلة للمناعة. وتدعم البيانات السريرية هذه الاستنتاجات. وتكشف البيانات أن نقل الكريات الحمر (RBC) يرتبط بزيادة خطر الانتان بعلاقةٍ بين الجرعة والاستجابة، إذ يتصاعد خطر الانتان بازدياد الحاجة إلى النقل.<sup>46</sup> وهذه المعرفة تُنير بلا شك الرعاية حول الجراحة والتوقّعات بشأن خطر الانتان.`
            }
          },
          {
            type: 'subheading', text: { en: 'Hair Removal', ar: 'إزالة الشعر' }
          },
          {
            type: 'paragraph', hy: '★ المقص لا الشفرة — عالي العائد',
            html: {
              en: `Removal of hair from the operative field has been a long-established practice of preoperative surgical preparation. If hair removal is necessary, data indicate that clippers should be used to remove hair from the site of operation. SSI risk is shown to be elevated if a razor or depilatory cream is used in place of clippers.<sup>47</sup>`,
              ar: `كانت إزالة الشعر من الحقل الجراحي ممارسةً راسخة منذ زمنٍ بعيد في التحضير الجراحي قبل العملية. وإذا لزمت إزالة الشعر، تشير البيانات إلى وجوب استخدام المقصّ (clippers) لإزالة الشعر من موضع العملية. وقد ثبت أن خطر الانتان يرتفع إذا استُخدمت شفرة الحلاقة أو كريم إزالة الشعر بدلاً من المقصّ.<sup>47</sup>`
            }
          },
          {
            type: 'subheading', text: { en: 'Operative Drapes and Barriers', ar: 'الحقول والحواجز الجراحية' }
          },
          {
            type: 'paragraph',
            html: {
              en: `Operative drapes or barriers are routinely used in surgery to isolate the operative field after skin preparation. It is thought that drapes and barriers protect the incision site from possible external contamination, hence limiting the opportunity for SSI. The type of barrier used—specifically, the use of plastic adhesive drapes with or without iodine or antimicrobial impregnation—has been evaluated in the literature. Although data on the topic are limited and show variable results,<sup>48</sup> national guidelines continue to recommend use of an iodophor-impregnated drape if a plastic adhesive is required and not otherwise contraindicated.<sup>10</sup> The use of wound protectors to exclude the abdominal wall and subcutaneous tissue from intraoperative contamination has also been studied. Data indicate improved infectious outcome with use of wound protectors across a multitude of studied patient populations.<sup>49–51</sup> Thus, use of a wound protector in intraabdominal surgery, specifically in clean-contaminated or contaminated fields, is likely useful in decreasing SSI risk.`,
              ar: `تُستخدَم الحقول أو الحواجز الجراحية روتينياً في الجراحة لعزل الحقل الجراحي بعد تحضير الجلد. ويُعتقَد أن الحقول والحواجز تحمي موضع الشقّ من التلوّث الخارجي المحتمل، فتحدّ من فرصة الانتان. وقد قُيِّم في الأدبيات نوع الحاجز المُستخدَم — وتحديداً استخدام الحقول اللاصقة البلاستيكية مع أو دون إشباعٍ باليود أو بمضادٍّ جرثومي. ومع أن البيانات حول الموضوع محدودة وتُظهِر نتائج متباينة،<sup>48</sup> تستمر الإرشادات الوطنية بالتوصية باستخدام حقلٍ مُشبَع باليودوفور إذا لزم استخدام لاصقٍ بلاستيكي ولم يكن هناك مضاد استطباب.<sup>10</sup> كما دُرِس استخدام واقيات الجرح لإبعاد جدار البطن والنسيج تحت الجلد عن التلوّث أثناء الجراحة. وتشير البيانات إلى تحسّن المُخرَج الانتاني مع استخدام واقيات الجرح عبر عددٍ كبير من فئات المرضى المدروسة.<sup>49–51</sup> ولذلك، يُرجَّح أن استخدام واقي الجرح في جراحة داخل البطن — وخاصةً في الحقول النظيفة-الملوّثة أو الملوّثة — مفيدٌ في خفض خطر الانتان.`
            }
          },
          {
            type: 'subheading', text: { en: 'Irrigation and Wound Closure', ar: 'الإرواء وإغلاق الجرح' }
          },
          {
            type: 'paragraph',
            html: {
              en: `The effect of irrigation and wound closure method on SSI rates has also been questioned and thoroughly researched. Specific questions of interest relate to the type of irrigation, suture, and dressing used. Additionally, the use and benefit of closing trays and glove and gown change before closure have been evaluated. Despite the existing research, there still exists much heterogeneity between providers on the best means to close an incision based on operation, contamination status, and clinical stability.<sup>52</sup> In regard to wound closure, there has been increasing interest in use of negative-pressure wound therapy (NPWT) overlying a closed incision. Recent sound data across most surgical specialties conclude that the use of prophylactic NPWT over a closed incision improved infectious outcomes across all contamination statuses.<sup>53</sup> Although not yet currently included in SSI prevention guidelines, NPWT over closed wounds should be seriously considered. In regard to suture type, much has been studied about the use of triclosan-coated sutures, that is, Vicryl or Polydioxanone suture coated with triclosan, an antimicrobial. Although the evidence is mixed,<sup>54</sup> multiple SSI prevention guidelines include the use of triclosan-coated suture. The use and type of irrigation and association with SSI have also been well studied. Intraoperative wound irrigation is thought to remove tissue debris, metabolic waste, and tissue exudate. Multiple meta-analyses in the past have shown reduction of SSI with irrigation; hence, irrigation is the standard of care. Many studies have subsequently evaluated the type of irrigant used and the effect on SSI. Much attention has specifically been paid to the efficacy of aqueous povidone-iodine as an irrigant. In fact, multiple guidelines recommend its use.<sup>1,9</sup> Despite these recommendations, the most recent evidence from both meta-analysis and RCTs has failed to prove its effectiveness.<sup>55,56</sup> The effect of changing gown and gloves before closing and the use of clean instruments for closure have also been well studied. A recent RCT showed efficacy in routine sterile glove and instrument change at time of abdominal wall closure in clean-contaminated and contaminated cases.<sup>57</sup>`,
              ar: `خضع تأثير طريقة الإرواء وإغلاق الجرح في معدّلات الانتان أيضاً للتساؤل والبحث المستفيض. وتتعلّق الأسئلة المحدّدة المثيرة للاهتمام بنوع الإرواء والخيط والضماد المُستخدَم. كما قُيِّم استخدام صواني الإغلاق وتبديل القفازات والرداء قبل الإغلاق وفائدتها. ورغم البحوث القائمة، لا يزال هناك تباينٌ كبير بين مقدّمي الرعاية حول أفضل وسيلةٍ لإغلاق الشقّ بحسب العملية وحالة التلوّث والاستقرار السريري.<sup>52</sup> وفيما يخصّ إغلاق الجرح، تزايد الاهتمام باستخدام المعالجة بالضغط السلبي للجرح (NPWT) فوق شقٍّ مُغلَق. وتخلص بياناتٌ حديثة متينة عبر معظم الاختصاصات الجراحية إلى أن استخدام NPWT الوقائي فوق شقٍّ مُغلَق حسّن المُخرَجات الانتانية عبر جميع حالات التلوّث.<sup>53</sup> ومع أنها لم تُدرَج بعد في إرشادات الوقاية من الانتان، ينبغي النظر بجدّية في استخدام NPWT فوق الجروح المُغلَقة. وفيما يخصّ نوع الخيط، دُرِس الكثير حول استخدام الخيوط المغلّفة بالتريكلوسان، أي خيط Vicryl أو Polydioxanone المغلّف بالتريكلوسان، وهو مضادٌّ جرثومي. ومع تباين الأدلة،<sup>54</sup> تتضمّن عدّة إرشاداتٍ للوقاية من الانتان استخدام الخيط المغلّف بالتريكلوسان. كما دُرِس جيداً استخدام الإرواء ونوعه وارتباطه بالانتان. ويُعتقَد أن إرواء الجرح أثناء الجراحة يزيل فُتات النسيج والفضلات الاستقلابية ونَتْح النسيج. وقد أظهرت عدّة تحليلاتٍ تلوية في الماضي خفض الانتان مع الإرواء؛ ومن ثمّ فإن الإرواء هو معيار الرعاية. وقد قيّمت دراساتٌ عديدة لاحقاً نوع سائل الإرواء المُستخدَم وأثره في الانتان. وأُولِي اهتمامٌ خاص لفعالية البوفيدون-يود المائي كسائل إرواء. بل إن عدّة إرشاداتٍ توصي باستخدامه.<sup>1,9</sup> ورغم هذه التوصيات، أخفقت أحدث الأدلة من التحليلات التلوية والتجارب المعشّاة المضبوطة في إثبات فعاليته.<sup>55,56</sup> كما دُرِس جيداً تأثير تبديل الرداء والقفازات قبل الإغلاق واستخدام أدواتٍ نظيفة للإغلاق. وأظهرت تجربةٌ معشّاة مضبوطة حديثة فعاليةً في التبديل الروتيني المعقّم للقفازات والأدوات وقت إغلاق جدار البطن في الحالات النظيفة-الملوّثة والملوّثة.<sup>57</sup>`
            }
          }
        ]
      },

      /* ===================== 5) ERAS, BUNDLES, SAFETY CULTURE ===================== */
      {
        id: 'systems',
        title: { en: 'ERAS Protocols, SSI Bundles & Safety Culture', ar: 'بروتوكولات ERAS وحزم الوقاية وثقافة السلامة' },
        intro: { en: 'Systems-level approaches that combine multiple evidence-based interventions to reduce SSI.', ar: 'مقارباتٌ على مستوى المنظومة تجمع تدخّلاتٍ متعددة قائمة على الأدلة للحدّ من الانتان.' },
        blocks: [
          { type: 'subheading', text: { en: 'Enhanced Recovery After Surgery (ERAS) Protocols and SSIs', ar: 'بروتوكولات التعافي المعزَّز بعد الجراحة (ERAS) والانتانات' } },
          {
            type: 'paragraph',
            html: {
              en: `Enhanced Recovery After Surgery (ERAS) protocols are multidisciplinary, multiphase pathways that have been developed to optimize patient outcomes based on available evidence. Although introduced over 30 years ago, the concept continues to gain momentum as the breadth of procedural protocols developed and studied continues to increase. ERAS protocols often combine preoperative, operative, and postoperative components, many of the very same components discussed within this chapter as factors associated with SSIs. Although many advantages of ERAS protocolization have been studied, one of the benefits is that of SSI reduction.`,
              ar: `بروتوكولات التعافي المعزَّز بعد الجراحة (ERAS) هي مساراتٌ متعددة التخصصات ومتعددة الأطوار طُوِّرت لتحسين مُخرَجات المريض استناداً إلى الأدلة المتاحة. ومع أنها أُدخِلت قبل أكثر من 30 عاماً، يستمر المفهوم في اكتساب الزخم مع استمرار اتّساع نطاق البروتوكولات الإجرائية المطوَّرة والمدروسة. وكثيراً ما تجمع بروتوكولات ERAS مكوّناتٍ سابقة للجراحة وأثناءها وبعدها، وكثيرٌ منها هو ذاته المكوّنات التي نُوقِشت في هذا الفصل كعواملَ مرتبطة بالانتان. ومع دراسة كثيرٍ من مزايا الأخذ ببروتوكولات ERAS، فإن إحدى الفوائد هي خفض الانتان.`
            }
          },
          {
            type: 'paragraph',
            html: {
              en: `Many surgical specialties have trialed ERAS protocolization and have shown reduction in SSI rates. Colorectal surgery was among the first specialties to embrace ERAS pathways and study their efficacy. Many studies within the colorectal realm have shown benefit, and a comprehensive recent systematic review and meta-analysis similarly concluded that ERAS significantly reduced the incidence of SSI.<sup>58</sup> A plethora of additional studies in non–colorectal surgery patients—encompassing general surgery, obstetrics/gynecology, surgical oncology, orthopedics, thoracic surgery, and urology—have similarly concluded that ERAS use is associated with a decreased risk of SSI.<sup>59–63</sup>`,
              ar: `جرّبت اختصاصاتٌ جراحية كثيرة الأخذ ببروتوكولات ERAS وأظهرت خفضاً في معدّلات الانتان. وكانت جراحة القولون والمستقيم من أوائل الاختصاصات التي تبنّت مسارات ERAS ودرست فعاليتها. وقد أظهرت دراساتٌ كثيرة في مجال القولون والمستقيم فائدة، وخلصت مراجعةٌ منهجية وتحليلٌ تلوي شاملان حديثان بالمثل إلى أن ERAS خفّض حدوث الانتان بشكلٍ ملموس.<sup>58</sup> كما خلص عددٌ وافر من الدراسات الإضافية لدى مرضى الجراحة غير القولونية المستقيمية — شاملةً الجراحة العامة، والتوليد/النسائية، وجراحة الأورام، والعظام، والصدر، والمسالك البولية — بالمثل إلى أن استخدام ERAS يترافق مع انخفاض خطر الانتان.<sup>59–63</sup>`
            }
          },
          {
            type: 'paragraph',
            html: {
              en: `Although the benefits appear to be clear, ERAS protocolization remains challenging to implement. The development, implementation, and data collection and analysis require significant resources. Additionally, protocolization often requires standardization among multiple providers and specialties, which often proves challenging secondary to resistance to change.`,
              ar: `ومع أن الفوائد تبدو واضحة، يبقى تطبيق بروتوكولات ERAS صعباً. فتطويرها وتطبيقها وجمع البيانات وتحليلها يتطلّب موارد كبيرة. كما أن وضعها في بروتوكولاتٍ موحَّدة كثيراً ما يتطلّب توحيداً بين مقدّمي رعايةٍ واختصاصاتٍ متعددة، وهو ما يثبت صعوبته غالباً بسبب مقاومة التغيير.`
            }
          },
          { type: 'subheading', text: { en: 'Surgical Site Infection Bundles', ar: 'حزم الوقاية من انتان موضع العمل الجراحي' } },
          {
            type: 'paragraph',
            html: {
              en: `Before the energy and excitement around ERAS protocolization for improved perioperative outcomes, including infectious and noninfectious measures, much attention had been given to the idea of "bundling" interventions to mitigate risk of infectious complications. Like ERAS protocols, SSI bundles often combine multiple preoperative, operative, and postoperative interventions that have been proven or suggested to decrease infectious risk. SSI bundles continue to be used at facility and institutional levels in an effort to reduce infectious postoperative complications. Data have shown that implementation of SSI bundles decreases infectious risks, particularly when a high proportion of the components are evidence based.<sup>64</sup> However, like any quality improvement initiative, actualized improved outcomes are highly variable and dependent on buy-in and effective, widespread utilization.<sup>65,66</sup>`,
              ar: `قبل النشاط والحماس حول الأخذ ببروتوكولات ERAS لتحسين المُخرَجات حول الجراحة — بما فيها المقاييس الانتانية وغير الانتانية — أُولِي اهتمامٌ كبير لفكرة «تحزيم» التدخّلات للتخفيف من خطر المضاعفات الانتانية. وعلى غرار بروتوكولات ERAS، كثيراً ما تجمع حزم الوقاية من الانتان تدخّلاتٍ متعددة سابقة للجراحة وأثناءها وبعدها ثبت أو رُجِّح أنها تخفّض الخطر الانتاني. وتستمر حزم الوقاية من الانتان في الاستخدام على مستوى المنشأة والمؤسسة سعياً لخفض المضاعفات الانتانية بعد الجراحة. وقد أظهرت البيانات أن تطبيق هذه الحزم يخفّض المخاطر الانتانية، وخاصةً حين تكون نسبةٌ عالية من مكوّناتها قائمة على الأدلة.<sup>64</sup> غير أنه — كأي مبادرةٍ لتحسين الجودة — تكون المُخرَجات المحسَّنة فعلياً شديدة التباين وتعتمد على القبول والاستخدام الفعّال والواسع.<sup>65,66</sup>`
            }
          },
          { type: 'subheading', text: { en: 'Safety Culture', ar: 'ثقافة السلامة' } },
          {
            type: 'paragraph',
            html: {
              en: `Safety culture refers to shared perceptions of safety policies and practices within a team, unit, or healthcare institution. Per the Agency for Healthcare Research and Quality, a culture of safety encompasses acknowledgment of the high-risk nature of an organization's activities and the determination to achieve consistently safe operation, a blame-free environment where individuals are able to report errors or near misses without fear or reprimand or punishment, encouragement of collaboration across ranks and disciplines to seek solutions to patient safety problems, and organizational commitment of resources to address safety concerns.<sup>67</sup> Although it is logically assumed that a safety climate is predictive of safe outcomes, effects in the healthcare realm, specifically in relation to healthcare-associated infections, remain unclear.<sup>68</sup> Understanding how safety culture—that is, the reliable performance of evidence-based prevention practices—relates to successful infection prevention is of utmost importance because the data and evidence are only as meaningful as their implementation. A recently published analysis of 55 articles supports a positive relationship between safety culture, improvement in infection prevention and control processes, and decreased healthcare-acquired infections.<sup>69</sup> As such, it seems that the effort and resources spent on building and maintaining a culture of safety will likely lead to improved rates of SSIs.`,
              ar: `تشير ثقافة السلامة إلى التصوّرات المشتركة لسياسات السلامة وممارساتها ضمن فريقٍ أو وحدةٍ أو مؤسسةٍ صحية. وبحسب وكالة أبحاث وجودة الرعاية الصحية، تشمل ثقافة السلامة: الاعتراف بالطبيعة عالية الخطورة لأنشطة المؤسسة والعزم على تحقيق تشغيلٍ آمنٍ باطّراد، وبيئةً خالية من إلقاء اللوم يستطيع فيها الأفراد الإبلاغ عن الأخطاء أو ما كاد يحدث دون خوفٍ أو توبيخٍ أو عقاب، وتشجيع التعاون عبر الرتب والاختصاصات لإيجاد حلولٍ لمشكلات سلامة المريض، والتزام المؤسسة بتخصيص الموارد لمعالجة مخاوف السلامة.<sup>67</sup> ومع أنه يُفترَض منطقياً أن مناخ السلامة يتنبّأ بالمُخرَجات الآمنة، تبقى التأثيرات في مجال الرعاية الصحية — وتحديداً فيما يتعلّق بالانتانات المرتبطة بالرعاية الصحية — غير واضحة.<sup>68</sup> وفهم كيفية ارتباط ثقافة السلامة — أي الأداء الموثوق لممارسات الوقاية القائمة على الأدلة — بالوقاية الناجحة من الانتان بالغ الأهمية، لأن البيانات والأدلة لا تكون ذات معنى إلا بقدر تطبيقها. ويدعم تحليلٌ نُشِر حديثاً لـ 55 مقالة وجود علاقةٍ إيجابية بين ثقافة السلامة، وتحسّن عمليات الوقاية من الانتان ومكافحته، وانخفاض الانتانات المكتسبة في الرعاية الصحية.<sup>69</sup> ولذلك، يبدو أن الجهد والموارد المبذولة في بناء ثقافة السلامة والحفاظ عليها ستؤدّي على الأرجح إلى تحسّن معدّلات الانتان.`
            }
          }
        ]
      },

      /* ===================== 6) DIAGNOSIS AND TREATMENT ===================== */
      {
        id: 'diagnosis',
        title: { en: 'Diagnosis and Treatment of SSIs', ar: 'تشخيص انتانات موضع العمل الجراحي وعلاجها' },
        intro: { en: 'Presentation, workup, empiric therapy, and source control.', ar: 'التظاهر، والاستقصاء، والمعالجة التجريبية، وضبط المصدر.' },
        blocks: [
          {
            type: 'paragraph', hy: '★ التظاهر السريري — عالي العائد',
            html: {
              en: `SSIs tend to present like most other infections; that is, patients seek medical care secondary to experiencing symptoms of local infection: redness, warmth, swelling, wound drainage, pain, and/or wound-healing concerns. Additionally, patients may endorse symptoms consistent with systemic infection—namely, lethargy, fevers, chills, and night sweats. Lastly, patients may present with symptoms related to the body cavity, deep space, or organ space associated with the operation. For example, an intraabdominal/pelvic infection after laparotomy for a cecal volvulus may present with enteral intolerance or dysuria. Alternatively, a mediastinal infection after ascending aortic arch repair via sternotomy may present with heart palpitations, chest pain, or pain with inspiration.`,
              ar: `تميل انتانات موضع العمل الجراحي إلى التظاهر كمعظم الانتانات الأخرى؛ أي أن المرضى يلتمسون الرعاية الطبية بسبب أعراض انتانٍ موضعي: احمرار، وحرارة، وتورّم، وتصريفٍ من الجرح، وألم، و/أو مخاوف تتعلّق بالتئام الجرح. كما قد يُبدي المرضى أعراضاً متّسقة مع انتانٍ جهازي — وهي الخمول، والحمّى، والقشعريرة، والتعرّق الليلي. وأخيراً، قد يتظاهر المرضى بأعراضٍ تتعلّق بجوف الجسم أو الحيز العميق أو حيز العضو المرتبط بالعملية. فعلى سبيل المثال، قد يتظاهر انتانٌ داخل البطن/الحوض بعد فتح البطن لانفتال الأعور بعدم تحمّلٍ معوي أو عُسر تبوّل. وبالمقابل، قد يتظاهر انتانٌ مُنصَّفي بعد إصلاح قوس الأبهر الصاعد عبر بضع القصّ بخفقانٍ قلبي أو ألمٍ صدري أو ألمٍ مع الشهيق.`
            }
          },
          {
            type: 'paragraph',
            html: {
              en: `The timing of onset and diagnosis of an SSI are variable and dependent on the operation type as well as the many perioperative factors previously discussed. Some patients may be diagnosed while still hospitalized from the index operation, whereas others will be diagnosed after discharge. Data suggest that patients undergoing laparotomy will present with an associated SSI at a median of 10 days postsurgery, with greater than 60% presenting postdischarge.<sup>64,70</sup> Thus, the use of technology to diagnose SSIs has been studied so as to potentially ease the patient burden of physically traveling to a care facility. Use of telemedicine only—that is, verbal communication without pictorial assessment—appears to be a feasible option across most locales and settings. However, data suggest that telemedicine-only postoperative assessment may lead to underreporting of SSIs and possible patient harm.<sup>71</sup> As a result, the use of remote assessment via patient-taken wound images and/or patient-generated health data has gained attention. Not only does this technology ease patient burden, but it allows for increased frequency of patient assessment. Increased oversight may lead to more timely identification of SSIs, thereby decreasing SSI-associated morbidity and healthcare use. Moreover, in the future, artificial intelligence will likely allow for automated patient assessment and diagnosis.<sup>72</sup>`,
              ar: `يتباين توقيت بدء انتان موضع العمل الجراحي وتشخيصه ويعتمد على نوع العملية وعلى كثيرٍ من العوامل حول الجراحة التي نُوقِشت سابقاً. فبعض المرضى قد يُشخَّصون أثناء بقائهم في المستشفى من العملية الأصلية، بينما يُشخَّص آخرون بعد الخروج. وتشير البيانات إلى أن المرضى الخاضعين لفتح البطن يتظاهرون بانتانٍ مرافق بوسيطٍ زمني قدره 10 أيام بعد الجراحة، مع تظاهر أكثر من 60% بعد الخروج.<sup>64,70</sup> ولذلك دُرِس استخدام التقنية لتشخيص الانتان بهدف التخفيف المحتمل من عبء انتقال المريض جسدياً إلى منشأة الرعاية. ويبدو استخدام التطبيب عن بُعد وحده — أي التواصل اللفظي دون تقييمٍ مصوّر — خياراً ممكناً عبر معظم المواقع والسياقات. غير أن البيانات تشير إلى أن التقييم بعد الجراحة بالتطبيب عن بُعد وحده قد يؤدّي إلى نقص الإبلاغ عن الانتانات وإلى أذيةٍ محتملة للمريض.<sup>71</sup> ونتيجةً لذلك، اكتسب استخدام التقييم عن بُعد عبر صورٍ للجرح يلتقطها المريض و/أو بياناتٍ صحية يولّدها المريض اهتماماً. ولا تخفّف هذه التقنية عبء المريض فحسب، بل تتيح زيادة وتيرة تقييمه. وقد تؤدّي زيادة الإشراف إلى تحديدٍ أكثر سرعةً للانتانات، فتخفّض المراضة المرتبطة بها واستخدام الرعاية الصحية. وعلاوةً على ذلك، سيتيح الذكاء الاصطناعي في المستقبل على الأرجح تقييماً وتشخيصاً آلياً للمريض.<sup>72</sup>`
            }
          },
          {
            type: 'paragraph',
            html: {
              en: `If an SSI is suspected based on clinical history, a comprehensive physical examination is warranted. To allow for complete assessment, all surgical dressings should be removed. The incisional site should then be examined for objective features of local infection, such as rubor, calor, purulent drainage, and tissue necrosis. Additionally, the patient should be evaluated for evidence of systemic infection, primarily via vital sign assessment of temperature, heart rate, blood pressure, and respiratory rate. Lastly, the deep space associated with the operation should be evaluated. For example, a patient presenting with concern for an infection of their laparotomy incision after a sigmoidectomy for perforated diverticulitis warrants an examination of the abdomen, pelvis, and anorectum. Alternatively, a patient who underwent debridement of the right superficial posterior compartment of the lower leg with subsequent closure warrants a thorough examination of the lower extremity.`,
              ar: `إذا اشتُبِه بانتان موضع العمل الجراحي بناءً على القصة السريرية، يلزم إجراء فحصٍ سريري شامل. ولإتاحة تقييمٍ كامل، ينبغي إزالة جميع الضمادات الجراحية. ثم يُفحَص موضع الشقّ بحثاً عن سماتٍ موضوعية للانتان الموضعي، كالاحمرار، والحرارة، والتصريف القيحي، ونخر النسيج. كما ينبغي تقييم المريض بحثاً عن دليلٍ على انتانٍ جهازي، أساساً عبر تقييم العلامات الحيوية: الحرارة، ومعدّل القلب، وضغط الدم، ومعدّل التنفّس. وأخيراً، ينبغي تقييم الحيز العميق المرتبط بالعملية. فمثلاً، المريض الذي يتظاهر بقلقٍ من انتان شقّ فتح البطن بعد استئصال السين لالتهاب الرتوج المثقوب يستلزم فحص البطن والحوض والشرج والمستقيم. وبالمقابل، المريض الذي خضع لتنضير الحجرة الخلفية السطحية اليمنى للساق ثم الإغلاق يستلزم فحصاً دقيقاً للطرف السفلي.`
            }
          },
          {
            type: 'paragraph',
            html: {
              en: `Based on the previously described examination, if concern exists only for superficial SSI, the incision will be often opened and drained, with microbiologic assessment of drainage via aerobic and anaerobic culture of the fluid. If the patient is exhibiting symptoms or signs of systemic and/or deep space infection, further investigation is often warranted via biochemical and radiographic studies. Pertinent laboratory evaluation often includes a complete blood count because an elevated white blood cell count may be indicative of infection. Inflammatory markers, C-reactive protein, and erythrocyte sedimentation rate are often elevated in the setting of infection and can be helpful diagnostically. If there is suspicion of deep-seated infection, ultrasound or cross-sectional imaging (CT scan/MRI) may yield diagnostic benefit.`,
              ar: `بناءً على الفحص الموصوف سابقاً، إذا اقتصر القلق على انتانٍ سطحي، فغالباً ما يُفتَح الشقّ ويُنزَح، مع تقييمٍ مكروبيولوجي للتصريف عبر زرعٍ هوائي ولاهوائي للسائل. وإذا كان المريض يُبدي أعراضاً أو علاماتٍ لانتانٍ جهازي و/أو حيزٍ عميق، فغالباً ما يلزم استقصاءٌ إضافي عبر دراساتٍ كيميائية حيوية وشعاعية. وكثيراً ما يشمل التقييم المخبري المناسب تعداد دمٍ كامل، لأن ارتفاع تعداد الكريات البيض قد يدلّ على الانتان. وغالباً ما ترتفع الواسمات الالتهابية، والبروتين الارتكاسي C (CRP)، وسرعة تثفّل الكريات الحمر (ESR) في سياق الانتان، ويمكن أن تكون مفيدةً تشخيصياً. وإذا وُجِد اشتباهٌ بانتانٍ عميق المستقَر، فقد يُفيد تشخيصياً الإيكو أو التصوير المقطعي (CT/MRI).`
            }
          },
          {
            type: 'paragraph', hy: '★ مبادئ المعالجة بالصادات — عالي العائد',
            html: {
              en: `The treatment of SSIs must be tailored to the type and severity of infection. Most SSIs will require initiation of antimicrobial therapy. Initiation of empiric antimicrobial therapy should be based on the likely causative organism. Both endogenous flora (the microbial makeup of the patient's skin, mucous membranes, and viscera) and exogenous flora (contamination via the operating room via air, instrument, materials, and staff) can be the causative source organism. The most common endogenous organisms implicated in SSIs are S. aureus, coagulase-negative staphylococci, Enterococcus, and Escherichia coli. The expected causative organism depends greatly on the procedure performed. In abdominopelvic operations, gram-negative bacilli and anaerobes are more common, whereas in orthopedic, cardiac, and vascular surgeries, the most common pathogens are S. aureus and coagulase-negative staphylococci. Additionally, when choosing empiric antibiotic therapy, it is also crucial to understand the local antibiotic resistance patterns as well as the patient's allergies, prior antibiotic exposure, and medical comorbidities. Once culture and sensitivity data return, the antibiotics should then be deescalated and tailored to the specific pathogen and its susceptibility profile. The duration of antimicrobial therapy is dependent on the source of the infection, the ability to attain adequate source control, and clinical response.`,
              ar: `يجب تكييف معالجة انتانات موضع العمل الجراحي بحسب نوع الانتان وشدّته. وستتطلّب معظم الانتانات بدء معالجةٍ بمضادّات الجراثيم. وينبغي أن يستند بدء المعالجة التجريبية بمضادّات الجراثيم إلى الكائن المُسبِّب المرجَّح. ويمكن أن تكون الجراثيم الداخلية المنشأ (التركيب الجرثومي لجلد المريض وأغشيته المخاطية وأحشائه) والجراثيم الخارجية المنشأ (التلوّث عبر غرفة العمليات من الهواء والأدوات والمواد والطاقم) هي الكائن المصدري المُسبِّب. وأشيع الكائنات الداخلية المنشأ المتورّطة في الانتانات هي المكورة العنقودية الذهبية، والمكورات العنقودية سلبية المخثِّر، والمكورات المعوية (Enterococcus)، والإشريكية القولونية (E. coli). ويعتمد الكائن المُسبِّب المتوقَّع اعتماداً كبيراً على الإجراء المُجرى. ففي عمليات البطن والحوض تكون العصيّات سلبية الغرام واللاهوائيات أشيع، بينما في جراحات العظام والقلب والأوعية تكون أشيع الممرضات المكورة العنقودية الذهبية والمكورات العنقودية سلبية المخثِّر. كما أنه عند اختيار المعالجة التجريبية بالصاد، من الحاسم أيضاً فهم أنماط المقاومة الجرثومية المحلية إضافةً إلى تحسّسات المريض، وتعرّضه السابق للصادات، وأمراضه المرافقة. وبمجرد عودة نتائج الزرع والتحسّس، ينبغي عندئذٍ تضييق طيف الصادات وتكييفها بحسب الممرض المحدّد وملمح حساسيته. وتعتمد مدة المعالجة بمضادّات الجراثيم على مصدر الانتان، والقدرة على تحقيق ضبطٍ كافٍ للمصدر، والاستجابة السريرية.`
            }
          },
          {
            type: 'paragraph', hy: '★ ضبط المصدر — عالي العائد',
            html: {
              en: `In addition to antimicrobial therapy, the management of SSIs often requires procedural intervention to attain source control. For superficial infections, removing sutures, staples, or topical glue is often required to allow for adequate drainage of the infection. Additionally, if devitalized or necrotic tissue is noted within the incisional wound, excisional debridement to healthy tissue is required. For deep incisional or organ space infection, drainage is often required via percutaneous or operative drainage with or without debridement. Regardless of modality chosen, the intention to liberate infection from a closed space is the same. If the superficial or deep space infection is noted to be in continuity with a foreign body (mesh, implant, metal), removal of that material, given concern for biofilm formation and inability to clear infection, must be entertained. Lastly, in patients with signs and symptoms of systemic infection, the tenets of therapy for the management of sepsis and septic shock should be followed.`,
              ar: `بالإضافة إلى المعالجة بمضادّات الجراثيم، كثيراً ما يتطلّب تدبير انتانات موضع العمل الجراحي تدخّلاً إجرائياً لتحقيق ضبط المصدر. ففي الانتانات السطحية، كثيراً ما يلزم نزع الخيوط أو الدبابيس أو الصمغ الموضعي لإتاحة تصريفٍ كافٍ للانتان. وإضافةً إلى ذلك، إذا لُوحِظ نسيجٌ ميّت أو متنخّر ضمن جرح الشقّ، يلزم التنضير الاستئصالي حتى النسيج السليم. أما في الانتان العميق الشقّي أو انتان حيز العضو، فكثيراً ما يلزم التصريف عبر تصريفٍ جلدي (عبر الجلد) أو جراحي مع أو دون تنضير. وبغضّ النظر عن الأسلوب المختار، تبقى النيّة واحدة: تحرير الانتان من حيزٍ مُغلَق. وإذا لُوحِظ أن الانتان السطحي أو العميق متّصلٌ بجسمٍ أجنبي (شبكة، طُعم، معدن)، فيجب التفكير في إزالة تلك المادة نظراً للقلق من تشكّل غشاءٍ حيوي وعدم القدرة على تصفية الانتان. وأخيراً، في المرضى ذوي علامات وأعراض الانتان الجهازي، ينبغي اتّباع مبادئ معالجة الإنتان والصدمة الإنتانية.`
            }
          }
        ]
      },

      /* ===================== 7) NOVEL PATHOGENESIS & MICROBIOME ===================== */
      {
        id: 'microbiome',
        title: { en: 'Novel Explanation of SSI Pathogenesis and the Microbiome', ar: 'تفسيرٌ جديد لإمراض انتان موضع العمل الجراحي والميكروبيوم' },
        intro: { en: 'The Trojan horse hypothesis and the role of the gut and oral microbiome.', ar: 'فرضية حصان طروادة ودور الميكروبيوم المعوي والفموي.' },
        blocks: [
          {
            type: 'paragraph', hy: '★ فرضية حصان طروادة — عالي العائد',
            html: {
              en: `As previously noted, it has long been postulated that SSI pathogenesis is secondary to direct incisional contamination in the perioperative period. Despite this widely held belief, the supportive evidence is weak. For instance, most pathogens that are causative of postoperative SSIs do not match cultures of the wound taken intraoperatively at the end of the case. As such, clinicians and researchers continue to explore alternative means of SSI pathogenesis. One such explanation is the Trojan horse hypothesis. This hypothesis is rooted in the idea that sterile postoperative wounds can become inoculated by a pathogen originating from a site remote from the operative wound. For example, pathogens from a site distant from the SSI location—such as teeth, gums, or gastrointestinal tract—can be taken up by immune cells, traverse to the operative site, and express virulence in parallel with inflammatory mediators (Fig. 25.2).<sup>73</sup> This hypothesis may provide clarity to the incongruency between operative incisional wound cultures and SSI causative organism as well as the emergence of SSIs at a time removed from the operation.`,
              ar: `كما أُشير سابقاً، طالما افتُرِض أن إمراض انتان موضع العمل الجراحي ناجمٌ عن تلوّث الشقّ المباشر في الفترة المحيطة بالجراحة. ورغم شيوع هذا الاعتقاد، فإن الأدلة الداعمة له ضعيفة. فعلى سبيل المثال، معظم الممرضات المُسبِّبة للانتانات بعد الجراحة لا تتطابق مع زروع الجرح المأخوذة أثناء الجراحة في نهاية العملية. ولذلك يستمر الأطباء والباحثون في استكشاف آلياتٍ بديلة لإمراض الانتان. وأحد هذه التفسيرات هو فرضية حصان طروادة. وتقوم هذه الفرضية على فكرة أن الجروح العقيمة بعد الجراحة يمكن أن تُلقَّح بممرضٍ ينشأ من موضعٍ بعيد عن الجرح الجراحي. فعلى سبيل المثال، يمكن للممرضات من موضعٍ بعيد عن مكان الانتان — كالأسنان أو اللثة أو السبيل الهضمي — أن تلتقطها الخلايا المناعية، وتنتقل إلى الموضع الجراحي، وتُعبِّر عن فوعتها بالتوازي مع الوسائط الالتهابية (الشكل 25.2).<sup>73</sup> وقد توفّر هذه الفرضية تفسيراً للتعارض بين زروع جرح الشقّ الجراحي والكائن المُسبِّب للانتان، وكذلك لظهور الانتانات في وقتٍ بعيد عن العملية.`
            }
          },
          {
            type: 'paragraph',
            html: {
              en: `Given increased acceptance of the Trojan horse mechanism for SSI pathogenesis, the role of the microbiome in SSI acquisition is gaining attention. The microbiome is defined as all of the commensal and pathogenic bacteria, viruses, and fungi and their genes, gene products, community structure, and environment. The skin microbiome has always been implicated, studied, and discussed in the realm of SSIs because the skin microbiome is deemed responsible for local contamination of an incision perioperatively. Increasing interest is being paid to the impact of the intestinal and oral microbiome on distant incisional infections. It is now conceptualized and understood that the intestinal microbiome provides health-promoting influence beyond the intestine via intestinal epithelial receptors that communicate via dendritic cells with elements of the systemic immune system. As such, although not fully elucidated in the literature, it is postulated that the ability to predict infectious outcomes may be tied to the ability of the microbiome to refaunate and direct a recovery immune response. Many perioperative stressors have been shown to negatively affect the intestinal microbiome, for instance, surgical stress, lack of enteral nutrition, exposure to antibiotics, and use of opioids. As such, the quest to understand the molecular details and mechanisms behind SSIs and the potential association with the intestinal microbiome must continue. Similarly, it is thought that pathogenic strains of bacteria within the oral cavity can possibly be causative of the development of distant incisional infections. Similar to the gut, it is described that oral pathogens camouflaged within gum crypts can travel to the site of stress (i.e., operative incision) and release their infectious payload jointly with immune mediators needed for healing. Clinically, poor oral hygiene has been linked to an increased risk of SSI. Investigation continues to better understand the molecular mechanisms underlying this association.<sup>74</sup>`,
              ar: `نظراً لتزايد قبول آلية حصان طروادة لإمراض الانتان, يكتسب دور الميكروبيوم في اكتساب الانتان اهتماماً. ويُعرَّف الميكروبيوم بأنه جميع الجراثيم والفيروسات والفطريات المُعايِشة والممرضة، وجيناتها، ونواتج جيناتها، وبنية مجتمعها، وبيئتها. ولطالما كان ميكروبيوم الجلد متورّطاً ومدروساً ومُناقَشاً في مجال الانتانات لأنه يُعدّ مسؤولاً عن التلوّث الموضعي للشقّ حول الجراحة. ويتزايد الاهتمام بتأثير الميكروبيوم المعوي والفموي في الانتانات الشقّية البعيدة. وصار من المفهوم الآن أن الميكروبيوم المعوي يقدّم تأثيراً مُعزِّزاً للصحة يتجاوز الأمعاء عبر مستقبلاتٍ في الظهارة المعوية تتواصل عبر الخلايا التغصّنية مع عناصر الجهاز المناعي الجهازي. ولذلك — ومع أن الأمر لم يُوضَّح تماماً في الأدبيات — يُفترَض أن القدرة على التنبّؤ بالمُخرَجات الانتانية قد ترتبط بقدرة الميكروبيوم على إعادة استيطان (إعادة تعمير) جراثيمه وتوجيه استجابةٍ مناعية للتعافي. وقد ثبت أن كثيراً من مُجهِدات الفترة المحيطة بالجراحة تؤثّر سلباً في الميكروبيوم المعوي، كالكرب الجراحي، وغياب التغذية المعوية، والتعرّض للصادات، واستخدام الأفيونات. ولذلك يجب أن يستمر السعي لفهم التفاصيل والآليات الجزيئية وراء الانتانات وارتباطها المحتمل بالميكروبيوم المعوي. وبالمثل، يُعتقَد أن سلالاتٍ ممرضة من الجراثيم في جوف الفم يمكن أن تكون مُسبِّبة لنشوء انتاناتٍ شقّية بعيدة. وعلى غرار الأمعاء، يُوصَف أن الممرضات الفموية المُتخفّية ضمن خبايا اللثة يمكن أن تنتقل إلى موضع الكرب (أي الشقّ الجراحي) وتُطلِق حمولتها الانتانية بالاشتراك مع الوسائط المناعية اللازمة للالتئام. وسريرياً، رُبِطت سوء صحة الفم بزيادة خطر الانتان. ويستمر البحث لفهمٍ أفضل للآليات الجزيئية الكامنة وراء هذا الارتباط.<sup>74</sup>`
            }
          }
        ]
      }
    ],

    quizMeta: {
      title: 'بنك الأسئلة — انتانات موضع العمل الجراحي',
      intro: 'أسئلة مستخرجة من فقرات الفصل المهمة (التعريف، الوبائيات، عوامل الخطر، الوقاية، التشخيص، العلاج، الميكروبيوم). بدّل اللغة من الأعلى.'
    },

    quiz: [
      {
        type: 'اختيار من متعدد', category: 'التعريف',
        q: B('Per the CDC definition, an infection is classified as an SSI if it occurs at/near the incision within how long after surgery when prosthetic material is implanted?',
             'بحسب تعريف CDC، يُصنَّف الانتان كانتان موضع عمل جراحي إذا حدث عند الشقّ أو قربه خلال أي مدة بعد الجراحة عند زرع مادة بديلة؟'),
        options: [
          B('Within 7 days', 'خلال 7 أيام'),
          B('Within 30 days', 'خلال 30 يوماً'),
          B('Within 90 days', 'خلال 90 يوماً'),
          B('Within 1 year', 'خلال سنة واحدة')
        ],
        correct: 2,
        exp: B('The CDC/NSQIP definition: infection at or near the surgical incision within 30 days, or within 90 days if prosthetic material is implanted at the time of surgery.',
               'تعريف CDC/NSQIP: انتانٌ عند الشقّ الجراحي أو قربه خلال 30 يوماً، أو خلال 90 يوماً إذا زُرعت مادة بديلة وقت الجراحة.')
      },
      {
        type: 'اختيار من متعدد', category: 'التصنيف',
        q: B('Into how many depth-based groups do the CDC NHSN and NSQIP classify SSIs?',
             'إلى كم مجموعة حسب العمق يصنّف CDC NHSN وNSQIP انتانات موضع العمل الجراحي؟'),
        options: [
          B('Two (superficial, deep)', 'مجموعتان (سطحي، عميق)'),
          B('Three (superficial incisional, deep incisional, organ/space)', 'ثلاث (سطحي شقّي، عميق شقّي، عضو/حيز)'),
          B('Four', 'أربع'),
          B('Five', 'خمس')
        ],
        correct: 1,
        exp: B('Three groups based on tissue depth: superficial incisional (skin/subcutaneous), deep incisional (fascia/muscle), and organ/space (deep to the muscle/connective tissue layer).',
               'ثلاث مجموعات حسب عمق النسيج: سطحي شقّي (الجلد/تحت الجلد)، وعميق شقّي (اللفافة/العضل)، وعضو/حيز (عميق تحت طبقة العضل/النسيج الضامّ).')
      },
      {
        type: 'اختيار من متعدد', category: 'الوبائيات',
        q: B('Approximately what proportion of all hospital-acquired infections do SSIs account for?',
             'ما هي تقريباً نسبة انتانات موضع العمل الجراحي من جميع الانتانات المكتسبة في المستشفى؟'),
        options: [
          B('5%', '5%'),
          B('10%', '10%'),
          B('20%', '20%'),
          B('40%', '40%')
        ],
        correct: 2,
        exp: B('SSIs account for 20% of all hospital-acquired infections, extend length of stay by ~9.7 days, and add ~$20,000 per admission.',
               'تشكّل انتانات موضع العمل الجراحي 20% من جميع الانتانات المكتسبة في المستشفى، وتُطيل الإقامة ~9.7 أيام، وتضيف ~20,000$ لكل قبول.')
      },
      {
        type: 'اختيار من متعدد', category: 'عوامل المريض',
        q: B('Which organism is the leading cause of SSIs and colonizes nearly one-third of the population?',
             'أيُّ كائنٍ هو السبب الأول لانتانات موضع العمل الجراحي ويستعمر نحو ثلث السكان؟'),
        options: [
          B('Escherichia coli', 'الإشريكية القولونية'),
          B('Pseudomonas aeruginosa', 'الزائفة الزنجارية'),
          B('Staphylococcus aureus', 'المكورة العنقودية الذهبية'),
          B('Enterococcus faecalis', 'المكورة المعوية البرازية')
        ],
        correct: 2,
        exp: B('Nearly one-third of people are colonized with S. aureus, which is the leading cause of SSIs. Decolonization most convincingly lowers gram-positive SSIs in orthopedic and cardiovascular surgery.',
               'نحو ثلث الناس مُستعمَرون بالمكورة العنقودية الذهبية، وهي السبب الأول للانتانات. وإزالة الاستعمار تخفّض على نحوٍ مقنع انتانات إيجابية الغرام في جراحة العظام والقلب والأوعية.')
      },
      {
        type: 'اختيار من متعدد', category: 'تصنيف الجرح',
        q: B('What is the approximate SSI risk for a clean surgical wound?',
             'ما هو خطر الانتان التقريبي للجرح الجراحي النظيف؟'),
        options: [
          B('1%–5%', '1%–5%'),
          B('3%–11%', '3%–11%'),
          B('10%–17%', '10%–17%'),
          B('>27%', 'أكثر من 27%')
        ],
        correct: 0,
        exp: B('Clean 1%–5%; clean-contaminated 3%–11%; contaminated 10%–17%; dirty-infected >27%. Also, 70%–95% of SSIs arise from the patient\'s own endogenous flora.',
               'نظيف 1%–5%؛ نظيف-ملوّث 3%–11%؛ ملوّث 10%–17%؛ قذر-مُنتَن أكثر من 27%. كما أن 70%–95% من الانتانات تنشأ من جراثيم المريض الداخلية المنشأ.')
      },
      {
        type: 'اختيار من متعدد', category: 'الوقاية',
        q: B('What is the guideline-recommended window for administering prophylactic antibiotics relative to incision?',
             'ما هي النافذة الموصى بها في الإرشادات لإعطاء الصادات الوقائية بالنسبة إلى الشقّ؟'),
        options: [
          B('Within 60 minutes before incision', 'خلال 60 دقيقة قبل الشقّ'),
          B('At the moment of incision only', 'لحظة الشقّ فقط'),
          B('Within 3 hours before incision', 'خلال 3 ساعات قبل الشقّ'),
          B('After wound closure', 'بعد إغلاق الجرح')
        ],
        correct: 0,
        exp: B('Consensus is to give antibiotics within 60 minutes of incision, dose by weight, redose at appropriate intervals, and STOP prophylaxis at wound closure (extra doses do not reduce SSI but increase adverse events).',
               'الإجماع هو إعطاء الصادات خلال 60 دقيقة من الشقّ، بجرعةٍ على الوزن، مع إعادة الجرعة بفواصلَ مناسبة، وإيقاف الوقاية عند إغلاق الجرح (الجرعات الإضافية لا تخفّض الانتان بل تزيد الأحداث الضائرة).')
      },
      {
        type: 'اختيار من متعدد', category: 'الوقاية',
        q: B('Which skin antisepsis is now standard (lower SSI risk) for the surgical site?',
             'أيُّ تطهيرٍ للجلد صار معيارياً (خطر انتان أقل) للموضع الجراحي؟'),
        options: [
          B('Povidone-iodine alone', 'البوفيدون-يود وحده'),
          B('Chlorhexidine gluconate + alcohol', 'غلوكونات الكلورهيكسيدين + الكحول'),
          B('Alcohol alone', 'الكحول وحده'),
          B('Hydrogen peroxide', 'بيروكسيد الهيدروجين')
        ],
        correct: 1,
        exp: B('Recent evidence favors chlorhexidine gluconate over povidone-iodine; alcohol is highly bactericidal but short-acting, so chlorhexidine + alcohol is standard unless contraindicated (allergy, open skin, exposed mucosa).',
               'تُفضّل الأدلة الحديثة الكلورهيكسيدين على البوفيدون-يود؛ والكحول قاتلٌ قوي لكنه قصير الأثر، لذا الكلورهيكسيدين + الكحول هو المعيار ما لم يوجد مضاد استطباب (تحسّس، جلد مفتوح، مخاطية مكشوفة).')
      },
      {
        type: 'صح/خطأ', category: 'الوقاية',
        q: B('If hair removal is necessary, a razor is preferred over clippers to reduce SSI risk.',
             'إذا لزمت إزالة الشعر، يُفضَّل استخدام شفرة الحلاقة على المقصّ لتقليل خطر الانتان.'),
        options: [B('True', 'صح'), B('False', 'خطأ')],
        correct: 1,
        exp: B('False. Clippers should be used; a razor or depilatory cream raises SSI risk. Ideally avoid hair removal unless necessary.',
               'خطأ. ينبغي استخدام المقصّ؛ فالشفرة أو كريم إزالة الشعر يرفع خطر الانتان. ويُفضَّل تجنّب إزالة الشعر إلا عند الضرورة.')
      },
      {
        type: 'اختيار من متعدد', category: 'الوقاية',
        q: B('Hypothermia associated with increased SSI is defined as a core temperature below what value?',
             'انخفاض الحرارة المترافق مع زيادة الانتان يُعرَّف بحرارةٍ مركزية أقل من أي قيمة؟'),
        options: [
          B('38°C', '38°م'),
          B('37°C', '37°م'),
          B('36°C', '36°م'),
          B('35°C', '35°م')
        ],
        correct: 2,
        exp: B('A recent meta-analysis defined hypothermia as <36°C, associated with increased SSI. Forced-air warming (especially underbody) outperforms passive insulation; prewarming helps.',
               'عرّف تحليلٌ تلوي حديث انخفاض الحرارة بأنه أقل من 36°م، وهو مرتبط بزيادة الانتان. والتدفئة بالهواء المدفوع (خاصةً أسفل الجسم) تتفوّق على العزل السلبي؛ والتدفئة المسبقة مفيدة.')
      },
      {
        type: 'اختيار من متعدد', category: 'التشخيص', case: 'مريض خضع لفتح البطن (laparotomy) وخرج من المستشفى بحالة جيدة.',
        q: B('For laparotomy patients, the median time to presentation of an associated SSI is about 10 days, and what fraction present after discharge?',
             'لدى مرضى فتح البطن، الوسيط الزمني لتظاهر الانتان المرافق نحو 10 أيام، وما هي النسبة التي تتظاهر بعد الخروج؟'),
        options: [
          B('Less than 10%', 'أقل من 10%'),
          B('About 30%', 'نحو 30%'),
          B('Greater than 60%', 'أكثر من 60%'),
          B('100%', '100%')
        ],
        correct: 2,
        exp: B('Median presentation ~10 days post-surgery, with >60% diagnosed after discharge — this drove interest in remote/telemedicine wound assessment (though telemedicine-only may underreport SSIs).',
               'الوسيط ~10 أيام بعد الجراحة، مع تشخيص أكثر من 60% بعد الخروج — وهذا دفع للاهتمام بالتقييم عن بُعد/التطبيب عن بُعد (مع أن التطبيب عن بُعد وحده قد ينقص الإبلاغ عن الانتانات).')
      },
      {
        type: 'اختيار من متعدد', category: 'العلاج',
        q: B('A deep SSI is found to be in continuity with surgical mesh. Beyond antibiotics and drainage, what must be considered?',
             'وُجِد انتانٌ عميق متّصلاً بشبكةٍ جراحية. بعد الصادات والتصريف، ماذا يجب أخذه بالحسبان؟'),
        options: [
          B('Continuing antibiotics indefinitely with the mesh in place', 'الاستمرار بالصادات بلا نهاية مع بقاء الشبكة'),
          B('Removal of the foreign material (biofilm concern)', 'إزالة المادة الأجنبية (القلق من الغشاء الحيوي)'),
          B('Hyperbaric oxygen only', 'الأكسجة عالية الضغط فقط'),
          B('No further intervention', 'لا تدخّل إضافي')
        ],
        correct: 1,
        exp: B('Source control is key. When infection is in continuity with a foreign body (mesh/implant/metal), removal must be entertained due to biofilm and inability to clear infection. Follow sepsis tenets if systemic.',
               'ضبط المصدر أساسي. وعندما يكون الانتان متّصلاً بجسمٍ أجنبي (شبكة/طُعم/معدن)، يجب التفكير بإزالته بسبب الغشاء الحيوي وتعذّر تصفية الانتان. واتّبع مبادئ الإنتان إن كان جهازياً.')
      },
      {
        type: 'صح/خطأ', category: 'الميكروبيوم',
        q: B('The "Trojan horse" hypothesis proposes that sterile postoperative wounds can be seeded by pathogens from a remote site (e.g., gut, teeth, gums) carried by immune cells.',
             'تقترح فرضية «حصان طروادة» أن الجروح العقيمة بعد الجراحة يمكن أن تُستوطَن بممرضاتٍ من موضعٍ بعيد (كالأمعاء أو الأسنان أو اللثة) تحملها الخلايا المناعية.'),
        options: [B('True', 'صح'), B('False', 'خطأ')],
        correct: 0,
        exp: B('True. It explains why most SSI pathogens don\'t match end-of-case wound cultures and why some SSIs appear late. Poor oral hygiene and gut microbiome disruption are linked to distant SSIs.',
               'صح. تفسّر لماذا لا تتطابق معظم ممرضات الانتان مع زروع الجرح في نهاية العملية ولماذا تظهر بعض الانتانات متأخرة. وسوء صحة الفم واضطراب الميكروبيوم المعوي مرتبطان بانتاناتٍ بعيدة.')
      }
    ]
  };
})();
