/* ============================================================
   التشريح الجراحي والجنين — Surgical Anatomy & Embryology
   المجال: التشريح/الفيزيولوجيا/الجنين/الباثولوجيا (الوزن 25%) — الجزء: التشريح والجنين
   المصدر: أساسيات التشريح والجنين المعيارية المتوافقة مع Sabiston 22e
   والمراجع الجراحية الأساسية (حقائق عالمية عالية العائد)
   ------------------------------------------------------------
   تغطية موسّعة شاملة — مادة مُعاد صياغتها بالكامل بصياغة نوطة/جداول
   من إنشائي (لا نسخ حرفي من أي مصدر). ثنائية اللغة (إنكليزي ↔ عربي).
   ============================================================ */
window.LECTURE_DATA = {
  meta: {
    pageTitle: 'التشريح الجراحي والجنين — البورد الجراحي',
    brand: 'M Y · E X A M S',
    title: 'التشريح الجراحي والجنين',
    subtitle: 'Surgical Anatomy & Embryology · تغطية موسّعة (الوزن 25%)',
    metaItems: [
      { icon: '🫀', text: 'الوزن: 25% (تشريح/جنين)' },
      { icon: '🧬', text: 'تغطية شاملة عالية العائد' },
      { icon: '🌐', text: 'إنكليزي ↔ عربي' }
    ],
    footer: {
      brand: 'M Y · E X A M S',
      line1: 'منصة تحضير البورد الجراحي',
      line2: 'التشريح والجنين الجراحي — حقائق معيارية موسّعة متوافقة مع Sabiston 22e والمراجع الأساسية'
    }
  },

  tabs: [
    { id: 'germlayers',   icon: '🧬', label: { en: 'Germ Layers',        ar: 'الطبقات الجنينية' } },
    { id: 'git-embryo',   icon: '🌀', label: { en: 'GI Embryology',      ar: 'جنين الجهاز الهضمي' } },
    { id: 'foregut',      icon: '🫃', label: { en: 'Foregut & Diaphragm', ar: 'الأمامي والحجاب' } },
    { id: 'headneck',     icon: '👤', label: { en: 'Head & Neck Embryo', ar: 'جنين الرأس والعنق' } },
    { id: 'gu-embryo',    icon: '🧫', label: { en: 'GU Embryology',      ar: 'جنين البولي التناسلي' } },
    { id: 'git-blood',    icon: '🩸', label: { en: 'GI Blood & Portal',  ar: 'التروية والبابي' } },
    { id: 'abdwall',      icon: '🧱', label: { en: 'Abd. Wall & Inguinal', ar: 'جدار البطن والإربية' } },
    { id: 'hpb',          icon: '🟤', label: { en: 'Hepatobiliary',      ar: 'الكبد والصفراء' } },
    { id: 'retroperit',   icon: '🗄️', label: { en: 'Retroperitoneum',    ar: 'خلف الصفاق' } },
    { id: 'peritoneum',   icon: '🪟', label: { en: 'Peritoneal Spaces',  ar: 'المسافات الصفاقية' } },
    { id: 'nerves',       icon: '⚡', label: { en: 'Surgical Nerves',    ar: 'الأعصاب الجراحية' } },
    { id: 'thorax',       icon: '🫁', label: { en: 'Thorax · Breast/Axilla', ar: 'الصدر · الثدي والإبط' } },
    { id: 'quiz',         icon: '📝', label: { en: 'Question Bank',      ar: 'بنك الأسئلة' } }
  ],

  sections: [
    /* ===================== 1) الطبقات الجنينية ===================== */
    {
      id: 'germlayers',
      title: { en: 'Germ Layers & Their Derivatives', ar: 'الطبقات الجنينية ومشتقّاتها' },
      intro: {
        en: 'Gastrulation (week 3) converts the bilaminar disc into three germ layers via the primitive streak. Knowing each layer’s derivatives explains the origin of nearly every congenital surgical lesion and many tumors.',
        ar: 'يحوّل التَّمَعِّي (تكوُّن الطبقات الجنينية — gastrulation) (الأسبوع 3) القرص ثنائي الطبقة إلى ثلاث طبقات جنينية عبر الخط البدئي. ومعرفة مشتقّات كل طبقة تفسّر منشأ معظم الآفات الجراحية الخلقية وكثيراً من الأورام.'
      },
      blocks: [
        {
          type: 'paragraph',
          html: {
            en: 'During the 3rd week, epiblast cells migrate through the <strong>primitive streak</strong>: the first wave displaces the hypoblast to become <strong>endoderm</strong>, the next forms intraembryonic <strong>mesoderm</strong>, and cells remaining in the epiblast become <strong>ectoderm</strong>. The <strong>notochord</strong> (axial midline) induces the overlying ectoderm to form the <strong>neural plate</strong> (neurulation). A specialized population at the lateral edges of the neural plate — the <strong>neural crest</strong> — delaminates and migrates widely; it is ectodermal in origin but behaves like a “fourth germ layer” and is a favorite exam topic because its failures cause neurocristopathies (Hirschsprung, some conotruncal heart defects, neuroblastoma, pheochromocytoma).',
            ar: 'خلال الأسبوع الثالث تهاجر خلايا الأديم الظاهري عبر <strong>الخط البدئي</strong>: الموجة الأولى تُزيح الأديم تحت الظاهري لتصير <strong>أديماً باطناً</strong>، والتالية تُشكّل <strong>الأديم المتوسّط</strong> داخل الجنين، والباقية في الأديم الظاهري تصير <strong>أديماً ظاهراً</strong>. ويُحرّض <strong>الحبل الظهري</strong> (الخط المحوري) الأديم الظاهر فوقه لتشكيل <strong>الصفيحة العصبية</strong> (الإِعْصاب/التَّكوُّن العصبي — neurulation). وتنفصل مجموعة خاصة على حافتي الصفيحة العصبية — <strong>العُرف العصبي</strong> — وتهاجر بعيداً؛ وهي ظاهرية المنشأ لكنها تُعدّ بمثابة «طبقة جنينية رابعة» وهي موضوع امتحاني مفضّل لأن أخطاءها تُسبّب اعتلالات العُرف العصبي (هيرشسبرونغ، بعض عيوب القلب المخروطية، ورم أرومي عصبي، ورم القواتم).'
          }
        },
        {
          type: 'table', hy: '★ مشتقّات الطبقات الثلاث',
          caption: { en: 'Germ layer derivatives (exhaustive)', ar: 'مشتقّات الطبقات الجنينية (مفصّلة)' },
          headers: [ { en: 'Layer', ar: 'الطبقة' }, { en: 'Major derivatives', ar: 'أهم المشتقّات' } ],
          rows: [
            [ { en: 'Surface ectoderm', ar: 'الأديم الظاهر السطحي' }, { en: 'Epidermis, hair, nails, sweat/mammary/sebaceous glands, lens, cornea epithelium, inner ear, anterior pituitary (Rathke pouch), tooth enamel, anal canal below dentate line, distal urethra', ar: 'البشرة، الشعر، الأظافر، الغدد العَرَقية/الثديية/الدهنية، عدسة العين، ظهارة القرنية، الأذن الداخلية، النخامى الأمامية (جيب Rathke)، مينا الأسنان، القناة الشرجية تحت الخط المسنّن، القسم النهائي (الحَشَفي) من الإحليل (distal/glanular urethra) المشتق من الأديم الظاهر' } ],
            [ { en: 'Neuroectoderm', ar: 'الأديم الظاهر العصبي' }, { en: 'CNS (brain, spinal cord), retina & optic nerve, posterior pituitary (neurohypophysis), pineal gland, astrocytes/oligodendrocytes/ependyma', ar: 'الجهاز العصبي المركزي (الدماغ والنخاع)، الشبكية والعصب البصري، النخامى الخلفية (النخامية العصبية — neurohypophysis)، الغدة الصنوبرية، النجميات/قليلة التغصّن/البطانة العصبية' } ],
            [ { en: 'Neural crest', ar: 'العُرف العصبي' }, { en: 'PNS ganglia & Schwann cells, enteric (Meissner/Auerbach) plexuses, adrenal MEDULLA, melanocytes, thyroid C-cells (calcitonin), parafollicular, odontoblasts, craniofacial bone & cartilage, aorticopulmonary septum, leptomeninges (pia/arachnoid)', ar: 'عقد الجهاز العصبي المحيطي وخلايا شوان، ضفائر الأمعاء (Meissner/Auerbach)، لُبّ الكظر، الخلايا الصباغية، الخلايا حول الجُرَيبية (خلايا C المفرزة للكالسيتونين — parafollicular/C-cells)، الأرومات السنّية، عظم وغضروف الوجه والقحف، الحاجز الأبهري الرئوي، السحايا الرقيقة (الحنون والعنكبوتية)' } ],
            [ { en: 'Mesoderm', ar: 'الأديم المتوسّط' }, { en: 'All muscle (smooth/cardiac/skeletal), bone, cartilage, connective tissue, dermis, heart & all vessels/blood/lymphatics, spleen, kidneys & ureters, gonads & internal genital ducts, adrenal CORTEX, serous membranes (peritoneum/pleura/pericardium), dura mater', ar: 'كل العضل (أملس/قلبي/هيكلي)، العظم، الغضروف، النسيج الضام، الأدمة، القلب وكل الأوعية/الدم/اللمف، الطحال، الكلى والحالبان، المناسل والأقنية التناسلية الباطنة، قشر الكظر، الأغشية المصلية (صفاق/جنب/تأمور)، الأم الجافية' } ],
            [ { en: 'Endoderm', ar: 'الأديم الباطن' }, { en: 'Epithelial lining of GI & respiratory tracts, liver & biliary tree, pancreas (parenchyma), thyroid follicular cells, parathyroids, thymus, tonsils, middle ear/eustachian tube, epithelium of bladder & most of urethra', ar: 'البطانة الظهارية للجهازين الهضمي والتنفّسي، الكبد والشجرة الصفراوية، البنكرياس (المتن)، خلايا الدرق الجريبية، جارات الدرق، التوتة، اللوزتان، الأذن الوسطى/نفير أوستاش، ظهارة المثانة ومعظم الإحليل' } ]
          ]
        },
        {
          type: 'info-box', variant: 'danger', hy: '★ المصائد الكلاسيكية',
          html: {
            en: '<strong>High-yield catches:</strong> adrenal <u>medulla</u> = neural crest (ectoderm) but adrenal <u>cortex</u> = mesoderm — two different origins in one organ. <strong>Spleen = mesoderm</strong> (from dorsal mesogastrium) despite its <em>foregut (celiac) blood supply</em> — it is NOT an endodermal/foregut organ. <strong>Parathyroids & thymus = endoderm</strong> (pharyngeal pouches). <strong>Posterior pituitary = neuroectoderm</strong> (neural downgrowth) while <strong>anterior pituitary = surface ectoderm</strong> (Rathke pouch). Microglia (CNS) are an exception — mesodermal (yolk-sac macrophages), not neuroectoderm.',
            ar: '<strong>مصائد عالية العائد:</strong> <u>لُبّ</u> الكظر = عُرف عصبي (ظاهر) لكن <u>قشر</u> الكظر = متوسّط — منشآن مختلفان في عضو واحد. <strong>الطحال = متوسّط</strong> (من المساريق المعدي الظهري) رغم <em>ترويته المعوية الأمامية (البطنية)</em> — فهو ليس عضواً باطنياً/معوياً أمامياً. <strong>جارات الدرق والتوتة = باطن</strong> (جيوب بلعومية). <strong>النخامى الخلفية = أديم عصبي</strong> (نُمُوّ عصبي نازل) بينما <strong>النخامى الأمامية = أديم ظاهر سطحي</strong> (جيب Rathke). والخلايا الدِّبقية الصِّغَرية (microglia) (CNS) استثناء — متوسّطة المنشأ (بلاعم كيس المح) لا أديم عصبي.'
          }
        },
        {
          type: 'list', style: 'fancy', hy: '★ اعتلالات العُرف العصبي',
          items: [
            { en: '<strong>Neurocristopathies</strong> (neural-crest failures): Hirschsprung disease (failed enteric ganglion migration), neuroblastoma & pheochromocytoma (sympathoadrenal line), melanoma (melanocytes), medullary thyroid carcinoma (C-cells, MEN2), Treacher Collins & DiGeorge (craniofacial/pharyngeal crest), Waardenburg & piebaldism (melanocyte), neurofibromatosis.', ar: '<strong>اعتلالات العُرف العصبي</strong> (أخطاء العُرف العصبي): داء هيرشسبرونغ (فشل هجرة العقد المعوية)، الورم الأرومي العصبي وورم القواتم (الخط الوديّ الكظري)، الميلانوما (الخلايا الصباغية)، سرطانة الدرق اللبية (خلايا C، MEN2)، Treacher Collins وDiGeorge (عُرف الوجه/البلعوم)، Waardenburg والبهاق الجزئي (الخلايا الصباغية)، الورام الليفي العصبي.' },
            { en: '<strong>Mesodermal subdivisions:</strong> paraxial (somites → sclerotome/myotome/dermatome), intermediate (urogenital), and lateral plate (somatic → body wall & parietal serosa; splanchnic → visceral serosa, gut wall smooth muscle, heart).', ar: '<strong>تقسيمات الأديم المتوسّط:</strong> محور-جانبي (الجُسَيدات → قِسم صلبي/عضلي/أدمي)، متوسّط (بولي تناسلي)، وصفيحة جانبية (جسدية → جدار الجسم والمصلية الجدارية؛ حشوية → المصلية الحشوية وعضل جدار الأمعاء الأملس والقلب).' }
          ]
        },
        {
          type: 'info-box', variant: 'info', hy: '★ الطحال الإضافي (splenule)',
          html: {
            en: '<strong>Accessory spleen (splenule/supernumerary spleen):</strong> small nodules of normal splenic tissue arising because separate splenic anlagen in the dorsal mesogastrium fail to fully coalesce. Found in roughly <strong>one in six to one in three people</strong>. The commonest site by far is the <strong>splenic hilum</strong>, followed by the <strong>tail of the pancreas and the gastrosplenic/splenocolic ligaments</strong>. Surgically critical point: when splenectomy is done for a <em>hematologic</em> indication (e.g., immune thrombocytopenia/ITP, hereditary spherocytosis), a missed accessory spleen can hypertrophy and cause <strong>relapse</strong> — so a deliberate search for (and removal of) all splenules is mandatory, and a post-splenectomy Howell-Jolly-negative smear with recurrent disease should prompt imaging for a retained splenule.',
            ar: '<strong>الطحال الإضافي (splenule / الطحال الزائد):</strong> عُقيدات صغيرة من نسيج طحالي طبيعي تنشأ لأن براعم الطحال المنفصلة في المساريق المعدي الظهري لا تندمج تماماً. تُوجَد لدى <strong>نحو سُدس إلى ثُلث الناس</strong>. وأشيع موضع لها بفارق كبير هو <strong>نقير الطحال (splenic hilum)</strong>، يليه <strong>ذيل البنكرياس والرباطان المعدي الطحالي والطحالي القولوني</strong>. النقطة الجراحية الحاسمة: عند إجراء استئصال الطحال لاستطباب <em>دموي</em> (مثل فرفرية نقص الصفيحات المناعية/ITP أو كثرة الكريات الكروية الوراثية)، قد يتضخّم طحال إضافي مُغفَل ويسبّب <strong>نُكساً</strong> — لذا يلزم البحث المتعمّد عن كل الطحالات الإضافية واستئصالها، وعودة المرض مع لطاخة خالية من أجسام Howell-Jolly تستدعي التصوير بحثاً عن طحال إضافي متبقٍّ.'
          }
        }
      ]
    },

    /* ===================== 2) جنين الجهاز الهضمي ===================== */
    {
      id: 'git-embryo',
      title: { en: 'GI Tract Embryology & Anomalies', ar: 'جنين الأنبوب الهضمي وتشوّهاته' },
      intro: {
        en: 'The primitive gut tube (endoderm-lined) is divided into foregut, midgut, and hindgut — each supplied by its own artery. Rotation errors, recanalization failures, and persistent embryonic ducts produce a classic catalog of neonatal surgical emergencies.',
        ar: 'ينقسم الأنبوب الهضمي البدئي (المبطّن بالأديم الباطن) إلى أمامي ومتوسّط وخلفي — لكلٍّ شريانه. وأخطاء الدوران وفشل إعادة التقنية وبقاء الأقنية الجنينية تُنتِج قائمة كلاسيكية من إسعافات الوليد الجراحية.'
      },
      blocks: [
        {
          type: 'card', hy: '★ الدوران الطبيعي للمعى المتوسّط',
          title: { en: 'Normal midgut rotation', ar: 'الدوران الطبيعي للمعى المتوسّط' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: 'The midgut (from the duodenojejunal junction to the proximal 2/3 of the transverse colon) grows faster than the abdominal cavity and <strong>herniates physiologically into the umbilical cord at ~week 6</strong>, around the axis of the SMA.', ar: 'ينمو المعى المتوسّط (من الوصل العفجي الصائمي إلى ثُلثي القولون المستعرض القريبين) أسرع من جوف البطن، و<strong>ينفتق فيزيولوجياً داخل الحبل السُّرّي ~الأسبوع 6</strong> حول محور الشريان المساريقي العلوي.' },
              { en: 'It rotates a total of <strong>270° counterclockwise around the SMA</strong> (90° while herniated + 180° on return), then <strong>returns to the abdomen at ~week 10–12</strong>.', ar: 'يدور بمجموع <strong>270° عكس عقارب الساعة حول SMA</strong> (90° وهو منفتق + 180° عند العودة)، ثم <strong>يعود إلى البطن ~الأسبوع 10–12</strong>.' },
              { en: 'Final result: the duodenojejunal flexure (ligament of Treitz) ends up in the <strong>left upper quadrant</strong>, the cecum descends to the <strong>right lower quadrant</strong>, and the mesenteric root runs obliquely from LUQ to RLQ — a <strong>broad base</strong> that resists volvulus.', ar: 'النتيجة النهائية: تنتهي الثنية العفجية الصائمية (رباط Treitz) في <strong>الربع العلوي الأيسر</strong>، وينزل الأعور إلى <strong>الربع السفلي الأيمن</strong>، ويسير جذر المساريق مائلاً من الربع العلوي الأيسر إلى السفلي الأيمن — <strong>قاعدة عريضة</strong> تقاوم الانفتال.' },
              { en: '<strong>Counting the rotation (a common nuance):</strong> the 270° is often broken down as an <strong>initial 90° around the SMA axis that begins at/just before herniation</strong>, then a further <strong>180° as the gut returns to the abdomen</strong> — all counterclockwise when viewed from the front. The single take-home is that the net <strong>270° counterclockwise</strong> is what swings the cecum from the left to the right lower quadrant and lays the duodenum behind the SMA.', ar: '<strong>عَدّ الدوران (فارق دقيق شائع):</strong> كثيراً ما يُقسَّم الـ270° إلى <strong>90° أولى حول محور SMA تبدأ عند/قُبيل الانفتاق</strong>، ثم <strong>180° إضافية عند عودة الأمعاء إلى البطن</strong> — وكلها عكس عقارب الساعة بالنظر من الأمام. والخلاصة الواحدة أن صافي <strong>270° عكس الساعة</strong> هو ما ينقل الأعور من الربع السفلي الأيسر إلى الأيمن ويضع العفج خلف SMA.' }
            ]}
          ]
        },
        {
          type: 'info-box', variant: 'danger', hy: '★★ سوء الدوران والانفتال',
          html: {
            en: '<strong>Malrotation</strong> = arrest of rotation (often at 90°/180°). The cecum sits high (RUQ/midline), peritoneal <strong>Ladd bands</strong> cross and obstruct the duodenum, and the mesentery has a <strong>narrow pedicle</strong> → high risk of <strong>midgut volvulus</strong>. <strong>Bilious vomiting in a neonate = malrotation with volvulus until proven otherwise</strong> — a true surgical emergency (bowel can infarct within hours). <strong>Upper GI contrast study</strong> is the gold standard (DJ junction right of midline; “corkscrew” duodenum). Treatment = <strong>Ladd procedure</strong>: counterclockwise detorsion, division of Ladd bands, widening of the mesenteric base, appendectomy, and placement of bowel in non-rotation (small bowel right, colon left).',
            ar: '<strong>سوء الدوران (malrotation)</strong> = توقّف الدوران (غالباً عند 90°/180°). يقع الأعور عالياً (ربع علوي أيمن/منتصف)، وتعبر <strong>حُزَم Ladd</strong> الصفاقية وتسدّ العفج، وللمساريق <strong>سُويقة ضيّقة</strong> → خطر عالٍ لـ<strong>انفتال المعى المتوسّط</strong>. <strong>الإقياء الصفراوي عند الوليد = سوء دوران مع انفتال حتى يُثبَت العكس</strong> — إسعاف جراحي حقيقي (قد تتنخّر الأمعاء خلال ساعات). و<strong>دراسة الظليل العلوية</strong> هي المعيار الذهبي (الوصل العفجي الصائمي يمين المنتصف؛ عفج «بريمة»). والعلاج = <strong>إجراء Ladd</strong>: فكّ الالتواء عكس الساعة، قطع حُزَم Ladd، توسيع قاعدة المساريق، استئصال الزائدة، ووضع الأمعاء بوضع عدم الدوران (الأمعاء الدقيقة يميناً، القولون يساراً).'
          }
        },
        {
          type: 'compare-grid', hy: '★ القيلة السُّرّية مقابل انشقاق البطن',
          cards: [
            { variant: 'acute', title: { en: 'Omphalocele', ar: 'القيلة السُّرّية (Omphalocele)' },
              blocks: [{ type: 'list', style: 'fancy', items: [
                { en: '<strong>Midline</strong> defect through the umbilical ring; herniated viscera <strong>COVERED by a sac</strong> (peritoneum + Wharton jelly + amnion). Cord inserts onto the sac.', ar: 'عيب <strong>متوسّط</strong> عبر الحلقة السُّرّية؛ الأحشاء المفتوقة <strong>مغطّاة بكيس</strong> (صفاق + هلام Wharton + سَلى). يرتكز الحبل على الكيس.' },
                { en: 'Failure of physiologic herniation to return / body-fold closure. May contain liver.', ar: 'فشل عودة الانفتاق الفيزيولوجي / إغلاق طيّات الجسم. قد يحوي الكبد.' },
                { en: '<strong>Strongly associated</strong> with other anomalies: cardiac, trisomies 13/18/21, <strong>Beckwith-Wiedemann</strong> (macroglossia, organomegaly, hypoglycemia), pentalogy of Cantrell. Worse prognosis.', ar: '<strong>يرافقه بقوّة</strong> تشوّهات أخرى: قلبية، تثلّثات 13/18/21، <strong>Beckwith-Wiedemann</strong> (ضخامة لسان، ضخامة أحشاء، نقص سكر)، خُماسية Cantrell (pentalogy). إنذار أسوأ.' },
                { en: 'AFP elevated; sac protects bowel → less inflammation; repair can be staged (silo).', ar: 'AFP مرتفع؛ الكيس يحمي الأمعاء → التهاب أقل؛ يمكن الإصلاح المرحلي (silo).' }
              ]}] },
            { variant: 'chronic', title: { en: 'Gastroschisis', ar: 'انشقاق البطن (Gastroschisis)' },
              blocks: [{ type: 'list', style: 'fancy', items: [
                { en: 'Full-thickness defect <strong>to the RIGHT of an intact umbilicus</strong>, <strong>NO covering sac</strong> — bowel floats freely in amniotic fluid.', ar: 'عيب كامل الثخانة <strong>يمين سُرّة سليمة</strong>، <strong>بلا كيس</strong> — الأمعاء تطفو حرّة في السائل السَّلوي.' },
                { en: 'Thought to be a vascular accident (right omphalomesenteric/umbilical vein involution). Liver almost never herniates.', ar: 'يُعتقد أنه حادث وعائي (ضمور الوريد السُّرّي المساريقي/السُّرّي الأيمن). نادراً جداً ينفتق الكبد.' },
                { en: 'Usually <strong>isolated</strong> (few associated anomalies) — EXCEPT intestinal atresia (bowel ischemia). Linked to young maternal age, smoking.', ar: 'عادةً <strong>معزول</strong> (تشوّهات مرافقة قليلة) — عدا رتق الأمعاء (إقفار معوي). يُرتبط بصغر عمر الأم والتدخين.' },
                { en: 'Bowel is <strong>inflamed, edematous, foreshortened (peel)</strong> from amniotic exposure → cover urgently; prolonged ileus expected.', ar: 'الأمعاء <strong>ملتهبة، وذمية، قصيرة (قشرة)</strong> من التعرّض السَّلوي → تُغطّى إسعافياً؛ ويُتوقّع شلل معوي (ileus) مطوّل.' }
              ]}] }
          ]
        },
        {
          type: 'info-box', variant: 'success', hy: '★ ميكل — قاعدة الـ2',
          html: {
            en: '<strong>Meckel diverticulum</strong> = persistent <strong>vitelline (omphalomesenteric) duct</strong>, the <em>most common congenital GI anomaly</em>. “Rule of 2s”: ~<strong>2%</strong> of people · <strong>2 feet</strong> proximal to the ileocecal valve · ~<strong>2 inches</strong> long · presents by age <strong>2</strong> · <strong>2 ectopic tissue types</strong> (gastric most common → bleeding/ulcer; pancreatic) · ~<strong>2:1</strong> male. It is a <u>TRUE</u> diverticulum (all layers) on the <strong>antimesenteric</strong> border of the ileum. Painless lower-GI bleeding in a child is the classic presentation; diagnose with a <strong>Meckel (technetium-99m pertechnetate) scan</strong> which highlights ectopic gastric mucosa. Other vitelline remnants: omphalomesenteric fistula, enterocyst, fibrous band (volvulus nidus), umbilical sinus.',
            ar: '<strong>رتج ميكل</strong> = بقاء <strong>القناة المُحّية (السُّرّية المساريقية)</strong>، وهو <em>أشيع تشوّه هضمي خلقي</em>. «قاعدة الـ2»: ~<strong>2%</strong> من الناس · على بُعد <strong>2 قدم</strong> قرب الصمام اللفائفي الأعوري · بطول ~<strong>2 إنش</strong> · يظهر قبل عمر <strong>2</strong> · <strong>نوعا نسيج هاجر</strong> (معدي الأشيع → نزف/قرحة؛ بنكرياسي) · بنسبة ~<strong>2:1</strong> ذكور. وهو رتج <u>حقيقي</u> (كل الطبقات) على الحافة <strong>المضادّة للمساريق</strong> من اللفائفي. والنزف الهضمي السفلي غير المؤلم عند الطفل هو التظاهر الكلاسيكي؛ ويُشخَّص بـ<strong>مسح ميكل (تكنيشيوم-99m بيرتكنيتات)</strong> الذي يُظهِر المخاطية المعدية الهاجرة. وبقايا مُحّية أخرى: ناسور سُرّي مساريقي، كيس معوي، حبل ليفي (بؤرة انفتال)، جيب سُرّي.'
          }
        },
        {
          type: 'table', hy: '★ رتق الأنبوب الهضمي — الآليات',
          caption: { en: 'Atresias: mechanism & hallmark', ar: 'الرتوق: الآلية والعلامة' },
          headers: [ { en: 'Lesion', ar: 'الآفة' }, { en: 'Mechanism', ar: 'الآلية' }, { en: 'Hallmark', ar: 'العلامة المميّزة' } ],
          rows: [
            [ { en: 'Duodenal atresia', ar: 'رتق العفج' }, { en: 'FAILURE OF RECANALIZATION (solid-cord stage not re-hollowed)', ar: 'فشل إعادة التقنية (مرحلة الحبل المصمت لا تُجوَّف)' }, { en: '“Double bubble” (no distal gas); ~30% Down syndrome; bilious if distal to ampulla', ar: '«فقاعة مزدوجة» (بلا غاز بعيد)؛ ~30% متلازمة داون؛ صفراوي إن كان بعد المَأبِض' } ],
            [ { en: 'Jejunoileal atresia', ar: 'رتق الصائم اللفائفي' }, { en: 'VASCULAR ACCIDENT in utero (mesenteric ischemia)', ar: 'حادث وعائي رحمي (إقفار مساريقي)' }, { en: '“Apple-peel/Christmas-tree” in type IIIb; multiple atresias possible', ar: '«قشرة التفاح/شجرة الميلاد» في النمط IIIb؛ رتوق متعدّدة ممكنة' } ],
            [ { en: 'Colonic atresia', ar: 'رتق القولون' }, { en: 'Vascular accident (rare)', ar: 'حادث وعائي (نادر)' }, { en: 'Distal obstruction, massive distension', ar: 'انسداد بعيد، تمدّد هائل' } ],
            [ { en: 'Imperforate anus', ar: 'الشرج الرتقي' }, { en: 'Abnormal urorectal septum / cloacal partition', ar: 'حاجز بولي مستقيمي شاذ / تقسيم مذرقي شاذ' }, { en: 'High vs low (levator); VACTERL screen', ar: 'مرتفع مقابل منخفض (الرافعة)؛ مسح VACTERL' } ]
          ]
        },
        {
          type: 'info-box', variant: 'warning',
          html: {
            en: '<strong>Duodenal atresia vs jejunoileal atresia — the classic distinction:</strong> duodenal atresia is a <em>recanalization</em> failure (intrinsic) and associates with Down syndrome, annular pancreas, and other foregut anomalies; jejunoileal atresia is a <em>vascular</em> (“infarct”) event and is usually isolated. This mechanism difference is heavily tested.',
            ar: '<strong>رتق العفج مقابل رتق الصائم اللفائفي — التمييز الكلاسيكي:</strong> رتق العفج فشل <em>إعادة تقنية</em> (داخلي) ويرتبط بمتلازمة داون والبنكرياس الحلقي وتشوّهات أمامية أخرى؛ ورتق الصائم اللفائفي حادث <em>وعائي</em> («احتشاء») وهو معزول غالباً. وهذا الفرق في الآلية يُسأل عنه كثيراً.'
          }
        },
        {
          type: 'card', hy: '★ هيرشسبرونغ والتشوّهات الشرجية المستقيمية',
          title: { en: 'Hirschsprung & anorectal malformations', ar: 'هيرشسبرونغ والتشوّهات الشرجية المستقيمية' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: '<strong>Hirschsprung disease</strong> = <strong>arrest of neural-crest enteric ganglion migration</strong> → <strong>aganglionic</strong> (no Meissner/Auerbach plexus) distal segment that cannot relax → functional obstruction. <strong>Rectosigmoid most common; aganglionosis is always continuous from the anus proximally.</strong>', ar: '<strong>داء هيرشسبرونغ</strong> = <strong>توقّف هجرة عقد العُرف العصبي المعوية</strong> → قطعة بعيدة <strong>عديمة العقد</strong> (بلا ضفيرة Meissner/Auerbach) لا ترتخي → انسداد وظيفي. <strong>الرتجي السيني الأشيع؛ ويبدأ العَوَز العقدي دائماً متّصلاً من الشرج صعوداً.</strong>' },
              { en: 'Presents as <strong>failure to pass meconium in 48 h</strong>, abdominal distension, bilious vomiting; <strong>explosive stool on rectal exam (squirt sign)</strong>. Associated with Down syndrome. Diagnosis: contrast enema (transition zone), anorectal manometry (absent RAIR), and <strong>confirmatory rectal biopsy = absent ganglion cells + hypertrophied nerve trunks + ↑acetylcholinesterase</strong>.', ar: 'يتظاهر بـ<strong>عدم خروج العِقي خلال 48 ساعة</strong>، تمدّد بطني، إقياء صفراوي؛ و<strong>براز انفجاري عند المسّ الشرجي (علامة النفخة)</strong>. يرتبط بمتلازمة داون. التشخيص: حقنة ظليلة (منطقة انتقالية)، قياس ضغط شرجي مستقيمي (غياب المنعكس الشرجي المستقيمي المثبّط)، و<strong>خزعة مستقيمية مؤكِّدة = غياب الخلايا العقدية + جذوع عصبية متضخّمة + ↑أستيل كولين أستراز</strong>.' },
              { en: '<strong>Anorectal malformations</strong> arise from faulty partition of the cloaca by the urorectal septum. Classified <strong>high vs low</strong> relative to the levator ani (puborectalis): low lesions → perineal anoplasty; high lesions → colostomy then posterior sagittal anorectoplasty (PSARP). Frequently part of <strong>VACTERL</strong> (Vertebral, Anal, Cardiac, TracheoEsophageal, Renal, Limb).', ar: '<strong>التشوّهات الشرجية المستقيمية</strong> تنشأ من تقسيم معيب للمذرق بالحاجز البولي المستقيمي. تُصنَّف <strong>مرتفعة مقابل منخفضة</strong> نسبةً إلى الرافعة الشرجية (العانية المستقيمية): المنخفضة → رأب شرج عجاني؛ والمرتفعة → فغر قولون ثم رأب شرجي مستقيمي خلفي سهمي (PSARP). وغالباً جزء من <strong>VACTERL</strong> (فقري، شرجي، قلبي، رغامي مريئي، كلوي، طرفي).' },
              { en: '<strong>Fistula patterns in anorectal malformations</strong> (high-yield specifics): in <strong>males</strong> a high/intermediate lesion most often ends in a <strong>rectourethral fistula</strong> (to the bulbar or prostatic urethra) or, highest of all, a <strong>rectovesical (bladder-neck) fistula</strong>; in <strong>females</strong> the typical fistula is <strong>rectovestibular</strong> (to the vaginal vestibule), with a low <strong>perineal/anocutaneous</strong> fistula in milder cases. A <strong>persistent cloaca</strong> — where rectum, vagina, and urethra share a <strong>single common channel opening onto the perineum</strong> — is the most complex female variant and demands careful reconstruction.', ar: '<strong>أنماط النواسير في التشوّهات الشرجية المستقيمية</strong> (تفاصيل عالية العائد): في <strong>الذكور</strong> غالباً ما تنتهي الآفة المرتفعة/المتوسّطة بـ<strong>ناسور مستقيمي إحليلي</strong> (إلى الإحليل البصلي أو البروستاتي) أو — وهو الأعلى — <strong>ناسور مستقيمي مثاني (عنق المثانة)</strong>؛ وفي <strong>الإناث</strong> الناسور النمطي <strong>مستقيمي دهليزي</strong> (إلى دهليز المهبل)، مع ناسور <strong>عجاني/جلدي شرجي</strong> منخفض في الحالات الأخف. و<strong>المذرق المستمر (persistent cloaca)</strong> — حيث يشترك المستقيم والمهبل والإحليل في <strong>قناة مشتركة واحدة تفتح على العجان</strong> — هو أعقد نمط أنثوي ويتطلّب إصلاحاً دقيقاً.' }
            ]}
          ]
        },
        {
          type: 'info-box', variant: 'info', hy: '★ امتداد هيرشسبرونغ ووراثته',
          html: {
            en: '<strong>Hirschsprung — extent & genetics:</strong> roughly <strong>four out of five cases are short-segment</strong> (limited to the rectosigmoid). At the severe end, <strong>total colonic aganglionosis (Zuelzer-Wilson syndrome)</strong> involves the entire colon, and rarely the disease extends into the small bowel. Because the aganglionic segment is always <em>continuous proximally from the anus</em>, a normal-caliber distal segment with proximal dilatation defines the transition zone. The condition is a <strong>neurocristopathy linked to the <em>RET</em> proto-oncogene</strong> — the same gene whose activating mutations cause <strong>MEN2 and medullary thyroid carcinoma</strong>, a classic crossover (loss-of-function in Hirschsprung vs gain-of-function in MEN2).',
            ar: '<strong>هيرشسبرونغ — الامتداد والوراثة:</strong> نحو <strong>أربعة من كل خمس حالات قصيرة القطعة</strong> (محصورة في الرتجي السيني). وفي الطرف الشديد، يصيب <strong>العَوَز العقدي القولوني الكلّي (متلازمة Zuelzer-Wilson)</strong> القولون بأكمله، ونادراً يمتدّ المرض إلى الأمعاء الدقيقة. ولأن القطعة عديمة العقد <em>متّصلة دائماً صعوداً من الشرج</em>، فإن قطعة بعيدة طبيعية القطر مع توسّع قريب تحدّد المنطقة الانتقالية. والحالة <strong>اعتلال عُرف عصبي مرتبط بطليعة الجين الوَرَمي <em>RET</em></strong> — وهو الجين نفسه الذي تسبّب طفراته المُفعِّلة <strong>MEN2 وسرطانة الدرق اللبية</strong>، وهو تقاطع كلاسيكي (فقدان وظيفة في هيرشسبرونغ مقابل اكتساب وظيفة في MEN2).'
          }
        },
        {
          type: 'card', hy: '★ الرتق الصفراوي والبنكرياس',
          title: { en: 'Biliary atresia & pancreas anomalies', ar: 'الرتق الصفراوي وتشوّهات البنكرياس' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: '<strong>Biliary atresia</strong> = progressive inflammatory obliteration of extrahepatic bile ducts (most often <em>perinatally acquired</em>, not a true “failure to canalize”). The <strong>#1 cause of neonatal cholestasis needing surgery</strong> and the leading indication for pediatric liver transplant. Presents at 2–8 weeks: <strong>persistent jaundice, acholic (pale) stools, dark urine, conjugated hyperbilirubinemia</strong>. Diagnose: ultrasound (absent/triangular cord sign, no gallbladder), HIDA (no excretion), and intraoperative cholangiogram. Treat <strong>early (&lt;60 days) with Kasai hepatoportoenterostomy</strong>; many still progress to transplant.', ar: '<strong>الرتق الصفراوي</strong> = انسداد التهابي تدريجي للأقنية الصفراوية خارج الكبد (غالباً <em>مكتسب حوالي الولادة</em> لا «فشل تقنية» حقيقي). وهو <strong>السبب الأول للركود الصفراوي الوليدي الجراحي</strong> والاستطباب الأول لزرع كبد الأطفال. يتظاهر بعمر 2–8 أسابيع: <strong>يرقان مستمر، براز شاحب عديم الصفراء، بول غامق، فرط بيليروبين مقترن</strong>. التشخيص: إيكو (غياب الأقنية/علامة الحبل المثلثي، لا مرارة)، HIDA (بلا إفراغ)، وتصوير صفراوي عمليّاتي. والعلاج <strong>مبكراً (&lt;60 يوماً) برأب Kasai (المفاغرة الكبدية البابية المعوية)</strong>؛ وكثيرون يتقدّمون للزرع.' },
              { en: '<strong>Pancreas:</strong> a <strong>ventral bud</strong> (with the bile duct) and a <strong>dorsal bud</strong> form; the ventral bud rotates posteriorly to fuse with the dorsal bud, creating the uncinate process and head. The <strong>main duct (Wirsung)</strong> = distal dorsal + ventral, draining via the <strong>major papilla</strong>; the proximal dorsal duct persists as the accessory <strong>duct of Santorini</strong> (minor papilla).', ar: '<strong>البنكرياس:</strong> يتكوّن <strong>برعم بطني</strong> (مع القناة الصفراوية) و<strong>برعم ظهري</strong>؛ ويدور البرعم البطني خلفياً ليندمج مع الظهري مكوّناً الناتئ الكلابي والرأس. و<strong>القناة الرئيسية (Wirsung)</strong> = الظهري البعيد + البطني، تَصُبّ عبر <strong>الحُليمة الكبرى</strong>؛ ويبقى الظهري القريب كالقناة الإضافية <strong>قناة Santorini</strong> (الحُليمة الصغرى).' },
              { en: '<strong>Annular pancreas</strong> = the ventral bud encircles the 2nd part of the duodenum → extrinsic duodenal obstruction (“double bubble,” bilious vomiting), associated with Down syndrome and duodenal atresia. Although it classically presents in the neonate, a partially obstructing ring may stay silent and <strong>first declare itself in adulthood</strong> with postprandial fullness, vomiting, or even pancreatitis.', ar: '<strong>البنكرياس الحلقي</strong> = البرعم البطني يطوّق العفج الثاني → انسداد عفجي خارجي («فقاعة مزدوجة»، إقياء صفراوي)، يرافق متلازمة داون ورتق العفج. ومع أنه يتظاهر كلاسيكياً عند الوليد، قد تبقى الحلقة المسدِّدة جزئياً صامتة و<strong>تظهر أول مرة في البلوغ</strong> بامتلاء بعد الطعام أو إقياء أو حتى التهاب بنكرياس.' },
              { en: '<strong>Pancreas divisum</strong> = failure of duct fusion → most of the gland drains through the <strong>small minor papilla</strong> → relative outflow obstruction; it is the <em>most common congenital pancreatic ductal variant</em>, present in roughly <strong>5–10% of people</strong>, and an occasional cause of recurrent pancreatitis (most carriers stay asymptomatic).', ar: '<strong>البنكرياس المنقسم</strong> = فشل اندماج القنوات → معظم الغدة تصرّف عبر <strong>الحُليمة الصغرى</strong> الضيّقة → انسداد جريان نسبي؛ وهو <em>أشيع تنوّع قناتي بنكرياسي خلقي</em>، يوجد لدى نحو <strong>5–10% من الناس</strong>، وسبب عَرَضي لالتهاب بنكرياس متكرّر (ويبقى معظم حامليه لاعرضيين).' },
              { en: '<strong>Pancreatic arterial blood supply (its own — not just the duodenal arcade):</strong> the <strong>head & uncinate process</strong> are fed by the paired <strong>anterior and posterior pancreaticoduodenal arcades</strong> — the <strong>superior pancreaticoduodenal artery (from the gastroduodenal → celiac)</strong> meeting the <strong>inferior pancreaticoduodenal artery (from the SMA)</strong>, the same shared arcade that makes the head inseparable from the duodenum in a Whipple. The <strong>neck, body & tail</strong> are supplied by branches of the <strong>SPLENIC artery</strong>: the <strong>dorsal pancreatic artery</strong>, the <strong>great pancreatic artery (arteria pancreatica magna)</strong>, and the <strong>caudal/transverse pancreatic arteries</strong> (these run along the gland and anastomose, so distal pancreatectomy usually takes the splenic vessels with the tail).', ar: '<strong>التروية الشريانية للبنكرياس (تروية البنكرياس نفسه لا قوس العفج فحسب):</strong> يُغذّى <strong>الرأس والناتئ الكلابي</strong> بالقوسين <strong>البنكرياسيين العفجيين الأمامي والخلفي</strong> — حيث يلتقي <strong>الشريان البنكرياسي العفجي العلوي (من المعدي العفجي ← الجذع البطني)</strong> بـ<strong>الشريان البنكرياسي العفجي السفلي (من SMA)</strong>، وهو القوس المشترك نفسه الذي يجعل الرأس غير قابل للفصل عن العفج في عملية Whipple. أما <strong>العنق والجسم والذيل</strong> فتُغذّيها فروع <strong>الشريان الطحالي</strong>: <strong>الشريان البنكرياسي الظهري (dorsal pancreatic)</strong>، و<strong>الشريان البنكرياسي الأكبر (pancreatica magna)</strong>، و<strong>الشرايين البنكرياسية الذيلية/المعترضة</strong> (تسير على طول الغدة وتتفاغر، ولذا يأخذ استئصال البنكرياس البعيد عادةً الأوعية الطحالية مع الذيل).' }
            ]}
          ]
        }
      ]
    },

    /* ===================== 3) الأمامي والحجاب ===================== */
    {
      id: 'foregut',
      title: { en: 'Foregut Derivatives & Diaphragm', ar: 'مشتقّات المعى الأمامي والحجاب' },
      intro: {
        en: 'The foregut spans esophagus to the 2nd part of the duodenum and buds off the respiratory tree, liver, pancreas, and the spleen-bearing mesentery. Its septation errors and the diaphragm’s four embryonic origins generate esophageal atresia/TEF and congenital diaphragmatic hernia.',
        ar: 'يمتدّ المعى الأمامي من المريء إلى العفج الثاني وتنبثق منه الشجرة التنفّسية والكبد والبنكرياس والمساريق الحامل للطحال. وأخطاء تحجيبه ومناشئ الحجاب الأربعة تُنتِج رتق المريء/الناسور الرغامي المريئي والفتق الحجابي الخلقي.'
      },
      blocks: [
        {
          type: 'card', hy: '★★ رتق المريء والناسور الرغامي المريئي',
          title: { en: 'Esophageal atresia & TEF', ar: 'رتق المريء والناسور الرغامي المريئي' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: 'A <strong>respiratory (laryngotracheal) diverticulum</strong> buds from the ventral foregut and is separated from the esophagus by the <strong>tracheoesophageal septum</strong>. Faulty septation → esophageal atresia (EA) ± tracheoesophageal fistula (TEF).', ar: 'يتبرعم <strong>رتج تنفّسي (حنجري رغامي)</strong> من المعى الأمامي البطني ويُفصَل عن المريء بـ<strong>الحاجز الرغامي المريئي</strong>. والتحجيب المعيب → رتق المريء (EA) ± ناسور رغامي مريئي (TEF).' },
              { en: '<strong>Most common type (~85%) = proximal EA + distal TEF (Gross type C)</strong>: blind upper pouch + lower esophagus joined to the trachea. Signs: drooling, choking with feeds, inability to pass an NG tube (coils in the pouch), and gastric distension from air crossing the fistula.', ar: '<strong>الأشيع (~85%) = رتق مريء قريب + ناسور بعيد (نمط Gross C)</strong>: جيب علوي مسدود + مريء سفلي متّصل بالرغامى. العلامات: سيلان لعاب، اختناق مع الرضعات، تعذّر تمرير أنبوب أنفي معدي (يلتفّ في الجيب)، وتمدّد معدي بهواء يعبر الناسور.' },
              { en: '<strong>H-type</strong> (isolated TEF, no atresia) presents later with recurrent aspiration/pneumonia. Strongly associated with <strong>VACTERL</strong>; <strong>polyhydramnios</strong> is a prenatal clue (greatest in pure atresia).', ar: '<strong>النمط H</strong> (ناسور معزول بلا رتق) يتظاهر متأخّراً باستنشاق/ذات رئة متكرّرة. ويرتبط بقوّة بـ<strong>VACTERL</strong>؛ و<strong>كثرة السائل السَّلوي</strong> علامة قبل ولادية (أعظمها في الرتق الصرف).' }
            ]}
          ]
        },
        {
          type: 'info-box', variant: 'success', hy: '★ مشتقّات المعى الأمامي',
          html: {
            en: '<strong>Foregut supply & derivatives:</strong> the entire foregut is supplied by the <strong>celiac trunk</strong>. Derivatives: esophagus, stomach, proximal duodenum (to the major papilla), liver & biliary tree, pancreas, and the lower respiratory tract — plus the <strong>spleen</strong> (develops in the dorsal mesogastrium, mesoderm, but shares splenic-artery/foregut supply). Stomach rotation (90° clockwise on its long axis + AP tilt) creates the <strong>lesser sac</strong>, swings the left vagus to the anterior surface and the right vagus posterior, and pulls the dorsal mesogastrium into the <strong>greater omentum</strong>.',
            ar: '<strong>تروية ومشتقّات المعى الأمامي:</strong> يُروى كامله بـ<strong>الجذع البطني</strong>. المشتقّات: المريء، المعدة، العفج القريب (حتى الحُليمة الكبرى)، الكبد والشجرة الصفراوية، البنكرياس، والطريق التنفّسي السفلي — إضافةً إلى <strong>الطحال</strong> (يتطوّر في المساريق المعدي الظهري، متوسّط، لكنه يشارك تروية الشريان الطحالي/الأمامي). ودوران المعدة (90° مع الساعة على محورها الطولي + ميل أمامي خلفي) يُنشئ <strong>الكيس الصغير</strong>، وينقل المبهم الأيسر إلى السطح الأمامي والأيمن إلى الخلفي، ويسحب المساريق المعدي الظهري إلى <strong>الثَّرب الكبير</strong>.'
          }
        },
        {
          type: 'card', hy: '★★ الجذوع المبهمة عند الفُرجة المريئية',
          title: { en: 'Vagal trunks at the esophageal hiatus', ar: 'الجذوع المبهمة عند الفُرجة المريئية' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: 'Because of the stomach’s rotation, the two vagi reorganize at the hiatus into an <strong>anterior vagal trunk = mainly the LEFT vagus</strong> and a <strong>posterior vagal trunk = mainly the RIGHT vagus</strong> (mnemonic <em>“LARP” — Left-Anterior, Right-Posterior</em>).', ar: 'بسبب دوران المعدة يُعاد تنظيم المبهمَين عند الفُرجة إلى <strong>جذع مبهم أمامي = المبهم الأيسر أساساً</strong> و<strong>جذع مبهم خلفي = المبهم الأيمن أساساً</strong> (حيلة <em>«LARP» — الأيسر أمامي، الأيمن خلفي</em>).' },
              { en: 'The <strong>anterior (left) trunk</strong> gives a <strong>hepatic branch</strong> (into the lesser omentum) and continues as the anterior nerve of Latarjet along the lesser curve; the <strong>posterior (right) trunk</strong> gives a <strong>celiac branch</strong> to the celiac plexus.', ar: 'يُعطي <strong>الجذع الأمامي (الأيسر)</strong> <strong>فرعاً كبدياً</strong> (داخل الثَّرب الصغير) ويستمرّ كعصب Latarjet الأمامي على الانحناء الصغير؛ ويُعطي <strong>الجذع الخلفي (الأيمن)</strong> <strong>فرعاً بطنياً (celiac branch)</strong> إلى الضفيرة البطنية.' },
              { en: 'A high posterior branch to the gastric fundus — the <strong>“criminal nerve of Grassi”</strong> — is notorious because if it is missed during a vagotomy it leaves an intact acid-secreting twig and is a classic cause of <strong>recurrent (persistent) ulcer after incomplete vagotomy</strong>.', ar: 'وثمة فرع خلفي عالٍ إلى قاع المعدة — <strong>«عصب Grassi الجاني» (criminal nerve of Grassi)</strong> — سيِّئ الصيت لأنه إن أُغفِل أثناء قطع المبهم ترك غُصيناً مفرزاً للحمض، وهو سبب كلاسيكي لـ<strong>القرحة الناكسة (المستمرة) بعد قطع مبهم ناقص</strong>.' }
            ]}
          ]
        },
        {
          type: 'card', highlight: true, hy: '★★ الفتق الحجابي الخلقي (CDH)',
          title: { en: 'Congenital diaphragmatic hernia (CDH)', ar: 'الفتق الحجابي الخلقي (CDH)' },
          blocks: [
            { type: 'paragraph', html: {
              en: 'The diaphragm forms from <strong>four parts</strong>: (1) <strong>septum transversum</strong> → central tendon; (2) <strong>pleuroperitoneal membranes</strong> → close the pericardioperitoneal canals; (3) dorsal mesentery of the esophagus → crura; (4) <strong>body-wall muscle</strong> → peripheral muscular rim. Failure of a pleuroperitoneal membrane to close lets abdominal viscera herniate into the thorax.',
              ar: 'يتكوّن الحجاب من <strong>أربعة أجزاء</strong>: (1) <strong>الحاجز المعترض</strong> → الوتر المركزي؛ (2) <strong>الأغشية الجنبية الصفاقية</strong> → تُغلِق القنوات التأمورية الصفاقية؛ (3) مساريق المريء الظهري → السويقتان؛ (4) <strong>عضل جدار الجسم</strong> → الحافة العضلية المحيطية. وفشل إغلاق غشاء جنبي صفاقي يسمح للأحشاء البطنية بالانفتاق إلى الصدر.'
            }},
            { type: 'list', style: 'fancy', items: [
              { en: '<strong>Bochdalek hernia</strong> = <strong>postero-lateral, ~90%, more often LEFT</strong> (right side shielded by the liver). The lethal physiology is <strong>pulmonary hypoplasia + persistent pulmonary hypertension</strong>, not the hernia itself. Neonatal respiratory distress, <strong>scaphoid abdomen</strong>, bowel sounds in the chest, mediastinal shift.', ar: '<strong>فتق Bochdalek</strong> = <strong>خلفي وحشي، ~90%، أكثره أيسر</strong> (اليمين محمي بالكبد). والفيزيولوجيا القاتلة <strong>نقص تنسّج رئوي + فرط ضغط رئوي مستمر</strong> لا الفتق نفسه. ضائقة تنفّسية وليدية، <strong>بطن زورقي</strong>، أصوات أمعاء في الصدر، انزياح منصف.' },
              { en: '<strong>Morgagni hernia</strong> = <strong>anterior (retrosternal/parasternal), rare, more often RIGHT</strong>, often asymptomatic/incidental in older children.', ar: '<strong>فتق Morgagni</strong> = <strong>أمامي (خلف القص/جانب القص)، نادر، أكثره أيمن</strong>، وغالباً لاعرضي/عَرَضي في الأطفال الأكبر.' },
              { en: 'Management: <strong>stabilize FIRST</strong> (gentle/“permissive hypercapnia” ventilation, treat pulmonary hypertension, ± ECMO). CDH repair is <strong>not</strong> an emergency — delay until the infant is physiologically stable.', ar: 'التدبير: <strong>التثبيت أولاً</strong> (تهوية لطيفة/«فرط كربون مسموح»، علاج فرط الضغط الرئوي، ± ECMO). وإصلاح CDH <strong>ليس</strong> إسعافاً — يُؤجَّل حتى يستقرّ الوليد فيزيولوجياً.' }
            ]}
          ]
        }
      ]
    },

    /* ===================== 4) جنين الرأس والعنق ===================== */
    {
      id: 'headneck',
      title: { en: 'Head & Neck Embryology', ar: 'جنين الرأس والعنق' },
      intro: {
        en: 'The pharyngeal apparatus = 6 arches (mesoderm + neural crest → muscles, nerves, arteries, cartilage), 4 endodermal pouches (glands), and ectodermal clefts (normally obliterated). It explains the thyroid, parathyroids, branchial cysts, and facial clefts.',
        ar: 'الجهاز البلعومي = 6 أقواس (متوسّط + عُرف عصبي → عضلات وأعصاب وشرايين وغضاريف)، 4 جيوب باطنية (غدد)، وشقوق ظاهرية (تُطمَس عادةً). وهو يفسّر الدرق وجارات الدرق والكيسات الخيشومية والشقوق الوجهية.'
      },
      blocks: [
        {
          type: 'table', hy: '★★ الأقواس البلعومية الستّة',
          caption: { en: 'Pharyngeal arches → nerve, muscles, cartilage', ar: 'الأقواس البلعومية ← العصب والعضلات والغضروف' },
          headers: [ { en: 'Arch', ar: 'القوس' }, { en: 'Cranial nerve', ar: 'العصب القحفي' }, { en: 'Muscles', ar: 'العضلات' }, { en: 'Skeletal/cartilage', ar: 'الهيكل/الغضروف' } ],
          rows: [
            [ '1', { en: 'V3 (mandibular)', ar: 'V3 (الفكّي السفلي)' }, { en: 'Muscles of MASTICATION, mylohyoid, ant. digastric, tensor tympani/palati', ar: 'عضلات المضغ، الضرسي اللامي، البطن الأمامية للعضلة ذات البطنين (anterior belly of digastric)، الموتِّرة الطبلية وموتِّرة شِراع الحنك (tensor tympani & tensor veli palatini)' }, { en: 'Maxilla, mandible (Meckel), malleus & incus', ar: 'الفك العلوي، السفلي (Meckel)، المطرقة والسندان' } ],
            [ '2', { en: 'VII (facial)', ar: 'VII (الوجهي)' }, { en: 'Muscles of FACIAL EXPRESSION, stapedius, stylohyoid, post. digastric', ar: 'عضلات تعابير الوجه، الرِّكابية، الإبري اللامي، البطن الخلفية للعضلة ذات البطنين (posterior belly of digastric)' }, { en: 'Stapes, styloid process, lesser horn & upper hyoid (Reichert)', ar: 'الرِّكاب، الناتئ الإبري، القرن الأصغر وأعلى اللامي (Reichert)' } ],
            [ '3', { en: 'IX (glossopharyngeal)', ar: 'IX (اللساني البلعومي)' }, { en: 'Stylopharyngeus', ar: 'الإبري البلعومي' }, { en: 'Greater horn & lower hyoid', ar: 'القرن الأكبر وأسفل اللامي' } ],
            [ '4', { en: 'X — superior laryngeal br.', ar: 'X — الفرع الحنجري العلوي' }, { en: 'Most PHARYNGEAL & SOFT-PALATE muscles, cricothyroid', ar: 'معظم عضلات البلعوم والحنك الرخو، الحلقية الدرقية' }, { en: 'Thyroid, cuneiform cartilages', ar: 'الغضروف الدرقي، الإسفيني' } ],
            [ '6', { en: 'X — recurrent laryngeal br.', ar: 'X — الفرع الحنجري الراجع' }, { en: 'INTRINSIC laryngeal muscles (except cricothyroid)', ar: 'عضلات الحنجرة الباطنة (عدا الحلقية الدرقية)' }, { en: 'Cricoid, arytenoid, corniculate cartilages', ar: 'الغضروف الحلقي، الطرجهالي، القرني' } ]
          ]
        },
        {
          type: 'info-box', variant: 'warning',
          html: {
            en: '<strong>Arch memory hooks:</strong> the <strong>5th arch regresses</strong> (so arches are 1,2,3,4,6). Nerves run <strong>caudal</strong> to their arch. Cricothyroid (arch 4) is the lone intrinsic laryngeal muscle on the <strong>superior</strong> laryngeal nerve; <em>all other</em> intrinsic laryngeal muscles (arch 6) are on the <strong>recurrent</strong> laryngeal. <strong>Aortic-arch (arch artery) derivatives:</strong> 1st → part of the <strong>maxillary artery</strong>; 2nd → <strong>stapedial & hyoid arteries</strong>; 3rd → common carotid + proximal internal carotid; 4th → (L) aortic arch / (R) proximal right subclavian; 6th → pulmonary arteries + (L) ductus arteriosus. The <strong>distal right 6th arch regresses</strong>, so on the RIGHT the recurrent laryngeal nerve slips up to hook under the <strong>right subclavian (a 4th-arch derivative)</strong>, whereas the persisting left 6th/ligamentum arteriosum keeps the <strong>LEFT</strong> recurrent laryngeal nerve looping under the arch.',
            ar: '<strong>روابط حفظ الأقواس:</strong> <strong>القوس الخامس يضمر</strong> (فالأقواس 1،2،3،4،6). والأعصاب تسير <strong>ذيلياً</strong> لقوسها. والحلقية الدرقية (القوس 4) هي العضلة الحنجرية الباطنة الوحيدة على العصب الحنجري <strong>العلوي</strong>؛ و<em>كل</em> العضلات الحنجرية الباطنة الأخرى (القوس 6) على <strong>الراجع</strong>. <strong>مشتقّات الأقواس الأبهرية (الشرايين القوسية):</strong> الأول → جزء من <strong>الشريان الفكّي (maxillary)</strong>؛ الثاني → <strong>الشريان الرِّكابي واللامي (stapedial & hyoid)</strong>؛ الثالث → السباتي المشترك + قريب السباتي الباطن؛ الرابع → (يسار) قوس الأبهر / (يمين) الجزء القريب من الشريان تحت الترقوة الأيمن؛ السادس → الشريانان الرئويان + (يسار) القناة الشريانية. و<strong>القسم البعيد من القوس السادس الأيمن يضمر</strong>، فعلى <strong>اليمين</strong> يرتفع العصب الحنجري الراجع ليلتفّ تحت <strong>تحت الترقوة الأيمن (مشتق من القوس الرابع)</strong>، بينما القوس السادس الأيسر الباقي/الرباط الشرياني يُبقي العصب الحنجري الراجع <strong>الأيسر</strong> ملتفّاً تحت القوس.'
          }
        },
        {
          type: 'table', hy: '★★ الجيوب البلعومية (Pouches)',
          caption: { en: 'Pharyngeal pouch derivatives (endoderm)', ar: 'مشتقّات الجيوب البلعومية (أديم باطن)' },
          headers: [ { en: 'Pouch', ar: 'الجيب' }, { en: 'Derivative', ar: 'المشتق' } ],
          rows: [
            [ '1', { en: 'Middle ear cavity, mastoid air cells & eustachian (auditory) tube; tympanic membrane (with 1st cleft)', ar: 'جوف الأذن الوسطى، خلايا الخشّاء الهوائية ونفير أوستاش (السمعي)؛ غشاء الطبل (مع الشق الأول)' } ],
            [ '2', { en: 'Palatine tonsil (crypts) + tonsillar epithelium', ar: 'اللوزة الحنكية (الخبايا) + ظهارة اللوزة' } ],
            [ '3', { en: 'INFERIOR parathyroids (dorsal wing) + THYMUS (ventral wing) — both descend', ar: 'جارات الدرق <strong>السفلية</strong> (الجناح الظهري) + <strong>التوتة</strong> (الجناح البطني) — كلاهما ينزل' } ],
            [ '4', { en: 'SUPERIOR parathyroids (dorsal wing) + ultimobranchial body → thyroid C-cells', ar: 'جارات الدرق <strong>العلوية</strong> (الجناح الظهري) + الجسم الخيشومي الأخير (الجسم خلف الخيشومي — ultimobranchial body) → خلايا الدرق C' } ]
          ]
        },
        {
          type: 'info-box', variant: 'danger', hy: '★ التقاطع 3/4',
          html: {
            en: '<strong>The classic crossover:</strong> the <strong>3rd pouch</strong> gives the <u>INFERIOR</u> parathyroids (with the thymus) and the <strong>4th pouch</strong> gives the <u>SUPERIOR</u> parathyroids — because the 3rd pouch is dragged further caudally by the descending thymus, it ends up <em>below</em> the 4th-pouch glands. Consequence: <strong>inferior parathyroids are far more variable in position and can be ectopic in the anterior mediastinum (within the thymus)</strong>, a key fact for parathyroid surgery. <strong>DiGeorge syndrome (22q11 deletion)</strong> = failed 3rd/4th pouch development → absent thymus (immunodeficiency) + absent parathyroids (hypocalcemia) + conotruncal cardiac defects.',
            ar: '<strong>التقاطع الكلاسيكي:</strong> <strong>الجيب الثالث</strong> يعطي جارات الدرق <u>السفلية</u> (مع التوتة)، و<strong>الجيب الرابع</strong> يعطي <u>العلوية</u> — ولأن الجيب الثالث يُسحَب أبعد ذيلياً بالتوتة النازلة، ينتهي <em>أسفل</em> غدد الجيب الرابع. والنتيجة: <strong>جارات الدرق السفلية أكثر تبايناً في الموضع وقد تكون هاجرة في المنصف الأمامي (داخل التوتة)</strong>، وهي حقيقة مفتاحية لجراحة جارات الدرق. و<strong>متلازمة DiGeorge (حذف 22q11)</strong> = فشل تطوّر الجيبين 3/4 → غياب التوتة (عوز مناعي) + غياب جارات الدرق (نقص كلس) + عيوب قلبية مخروطية.'
          }
        },
        {
          type: 'card', hy: '★★ نزول الدرق وكيسات العنق',
          title: { en: 'Thyroid descent & neck cysts', ar: 'نزول الدرق وكيسات العنق' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: 'The thyroid is the <strong>first endocrine gland to develop</strong>; it arises from the <strong>foramen cecum</strong> at the junction of the anterior 2/3 and posterior 1/3 of the tongue and descends anterior to the hyoid via the <strong>thyroglossal duct</strong>, which normally involutes.', ar: 'الدرق <strong>أول غدة صمّاء تتطوّر</strong>؛ ينشأ من <strong>الثقبة العوراء</strong> عند ملتقى ثُلثي اللسان الأماميين وثُلثه الخلفي، وينزل أمام اللامي عبر <strong>القناة الدرقية اللسانية</strong> التي تضمر عادةً.' },
              { en: '<strong>Thyroglossal duct cyst:</strong> the most common congenital midline neck mass; <strong>MIDLINE, moves UP with swallowing and tongue protrusion</strong> (tethered to the hyoid/foramen cecum). Excision = <strong>Sistrunk procedure</strong> (cyst + tract + the <strong>central portion of the hyoid body</strong>) to prevent recurrence. May be the patient’s <em>only</em> functioning thyroid (lingual thyroid) — image before excising.', ar: '<strong>الكيس الدرقي اللساني:</strong> أشيع كتلة عنقية متوسّطة خلقية؛ <strong>متوسّط، يصعد مع البلع وإخراج اللسان</strong> (مرتبط باللامي/الثقبة العوراء). الاستئصال = <strong>إجراء Sistrunk</strong> (الكيس + المسار + <strong>الجزء المركزي من جسم اللامي</strong>) لمنع النكس. وقد يكون <em>الدرق الوظيفي الوحيد</em> (درق لساني) — صوّر قبل الاستئصال.' },
              { en: '<strong>Branchial cleft cyst:</strong> <strong>LATERAL</strong> neck mass anterior to the sternocleidomastoid; >90% from the <strong>2nd cleft</strong>, with a tract running between internal & external carotid to the tonsillar fossa. Painless unless infected; excise the whole tract.', ar: '<strong>الكيس الخيشومي:</strong> كتلة <strong>جانبية</strong> أمام القترائية؛ >90% من <strong>الشق الثاني</strong>، ومساره بين السباتيين الباطن والظاهر حتى حفرة اللوزة. غير مؤلم إلا إن أُنتِن؛ استأصل المسار كاملاً.' },
              { en: '<strong>Other cleft anomalies (less common but tested):</strong> a <strong>1st-cleft</strong> anomaly tracks near the <strong>external auditory canal and parotid</strong>, so its excision puts the <strong>facial nerve at risk</strong>. <strong>3rd/4th-arch (pyriform-sinus) sinuses</strong> almost always present on the <strong>LEFT</strong> as a recurrent neck abscess or suppurative thyroiditis, with a tract from the pyriform fossa to the thyroid lobe — definitive treatment includes obliterating the internal pyriform-sinus opening.', ar: '<strong>تشوّهات الشقوق الأخرى (أقل شيوعاً لكنها مُمتَحَنة):</strong> يسير تشوّه <strong>الشق الأول</strong> قرب <strong>مجرى السمع الظاهر والغدة النكفية</strong>، فيُعرّض <strong>العصب الوجهي للخطر</strong> عند استئصاله. أما جيوب <strong>القوس 3/4 (الجيب الكُمّثري)</strong> فتظهر غالباً على <strong>اليسار</strong> كخرّاج عنقي ناكس أو التهاب درق قيحي، بمسار من الحفرة الكُمّثرية إلى فصّ الدرق — والعلاج النهائي يشمل طمس الفُتحة الداخلية في الجيب الكُمّثري.' }
            ]}
          ]
        },
        {
          type: 'info-box', variant: 'danger', hy: '★★ حُدَيبة Zuckerkandl ومعلَم العصب الراجع',
          html: {
            en: '<strong>Tubercle of Zuckerkandl — the surgeon’s pointer to the recurrent laryngeal nerve:</strong> this is the <strong>postero-lateral bulge of the thyroid lobe</strong> (a posterior extension of glandular tissue toward the tracheoesophageal groove). It is the <strong>single most reliable landmark for the recurrent laryngeal nerve (RLN)</strong>: in the great majority of patients the <strong>RLN runs deep (medial) to the tubercle</strong>, so the tubercle effectively “points” to the nerve as it heads for the larynx. It also reliably marks the <strong>superior parathyroid gland</strong>, which usually sits just cranial/dorsal to it. Practical rule: when a prominent tubercle is encountered during thyroidectomy, look for the RLN <em>immediately deep and medial</em> to it before dividing the ligament of Berry — a high-yield way to keep the nerve safe.',
            ar: '<strong>حُدَيبة Zuckerkandl — مؤشِّر الجرّاح إلى العصب الحنجري الراجع:</strong> هي <strong>النتوء الخلفي الوحشي لفصّ الدرق</strong> (امتداد خلفي للنسيج الغُدّي نحو الميزابة الرغامية المريئية). وهي <strong>أوثق معلَم مفرد للعصب الحنجري الراجع (RLN)</strong>: ففي الغالبية العظمى من المرضى <strong>يسير RLN عميقاً (إنسياً) للحُدَيبة</strong>، فكأنها «تشير» إلى العصب في طريقه إلى الحنجرة. كما تُعلِّم بثبات <strong>جارة الدرق العلوية</strong> التي تقع عادةً قُحفيّها/خلفها مباشرةً. قاعدة عملية: عند مصادفة حُدَيبة بارزة أثناء استئصال الدرق، ابحث عن RLN <em>عميقاً وإنسياً</em> لها مباشرةً قبل قطع رباط Berry — وهي طريقة عالية العائد للحفاظ على العصب.'
          }
        },
        {
          type: 'info-box', variant: 'success', hy: '★ تروية جارات الدرق',
          html: {
            en: '<strong>Parathyroid blood supply (key to gland preservation):</strong> the <strong>inferior thyroid artery (a branch of the thyrocervical trunk) is the dominant supply to BOTH the superior and the inferior parathyroid glands</strong> — even the superior glands usually feed off ascending branches of the inferior thyroid artery rather than the superior thyroid artery. Two practical consequences: (1) during thyroidectomy, ligate vessels <strong>on the thyroid capsule (capsular dissection)</strong> distal to the parathyroid branches to keep the glands perfused; (2) a parathyroid that loses its pedicle should be <strong>minced and auto-transplanted</strong> (e.g., into the sternocleidomastoid or forearm) to prevent permanent hypoparathyroidism. <strong>Thyroidea ima artery (artery of Neubauer):</strong> an inconstant accessory vessel present in only a small minority (about one in fifty up to roughly one in eight people) that arises low — from the <strong>brachiocephalic (innominate) trunk, the aortic arch, or occasionally the right common carotid</strong> — and ascends <em>in the midline</em> to reach the <strong>thyroid isthmus</strong>. It matters as an unexpected source of brisk bleeding during a <strong>low tracheostomy or thyroidectomy</strong>, so it should be anticipated when working low in front of the trachea.',
            ar: '<strong>تروية جارات الدرق (مفتاح الحفاظ على الغدد):</strong> <strong>الشريان الدرقي السفلي (فرع من الجذع الدرقي الرقبي) هو المُغذّي المسيطر لكلٍّ من جارات الدرق العلوية والسفلية</strong> — حتى الغدد العلوية تتغذّى عادةً من فروع صاعدة للشريان الدرقي السفلي لا من الشريان الدرقي العلوي. ولهذا نتيجتان عمليتان: (1) أثناء استئصال الدرق، اربط الأوعية <strong>على محفظة الدرق (تسليخ محفظي)</strong> بعيداً عن فروع جارات الدرق للحفاظ على ترويتها؛ (2) جارة الدرق التي تفقد سُويقتها تُقطَّع و<strong>تُزرَع ذاتياً</strong> (مثلاً في القترائية أو الساعد) لتجنّب قصور جارات الدرق الدائم. <strong>الشريان الدرقي الأدنى (thyroidea ima / شريان Neubauer):</strong> وعاء إضافي غير ثابت موجود لدى أقلّية صغيرة فقط (نحو واحد من خمسين حتى قرابة واحد من ثمانية) ينشأ منخفضاً — من <strong>الجذع العضدي الرأسي (brachiocephalic/innominate) أو قوس الأبهر أو أحياناً السباتي المشترك الأيمن</strong> — ويصعد <em>في الخط الناصف</em> ليصل <strong>برزخ الدرق (isthmus)</strong>. وأهمّيته أنه مصدر نزف غزير غير متوقَّع أثناء <strong>خزع الرغامى المنخفض أو استئصال الدرق</strong>، فيجب توقّعه عند العمل منخفضاً أمام الرغامى.'
          }
        },
        {
          type: 'card', hy: '★ شقّ الشفة والحنك',
          title: { en: 'Cleft lip & palate', ar: 'شقّ الشفة والحنك' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: '<strong>Cleft LIP</strong> = failure of fusion of the <strong>maxillary prominence with the medial nasal prominence</strong> (intermaxillary segment) → defect lateral to the philtrum; can be unilateral/bilateral.', ar: '<strong>شقّ الشفة</strong> = فشل اندماج <strong>البروز الفكي العلوي مع البروز الأنفي الإنسي</strong> (القطعة بين الفكّين) → عيب وحشي الفلتروم؛ قد يكون أحادياً/ثنائياً.' },
              { en: '<strong>Cleft PALATE</strong> = failure of fusion of the <strong>palatine shelves</strong> with each other / with the primary palate & nasal septum. The <strong>incisive foramen</strong> divides primary (anterior) from secondary (posterior) palate clefts. Cleft lip & cleft palate are <strong>distinct events</strong> and can occur separately or together.', ar: '<strong>شقّ الحنك</strong> = فشل اندماج <strong>الرفوف الحنكية</strong> مع بعضها / مع الحنك البدئي والحاجز الأنفي. و<strong>الثقبة القاطعة</strong> تفصل شقوق الحنك البدئي (الأمامي) عن الثانوي (الخلفي). وشقّ الشفة وشقّ الحنك <strong>حدثان متمايزان</strong> وقد يحدثان منفصلين أو معاً.' }
            ]}
          ]
        }
      ]
    },

    /* ===================== 5) جنين البولي التناسلي ===================== */
    {
      id: 'gu-embryo',
      title: { en: 'Genitourinary Embryology', ar: 'جنين الجهاز البولي التناسلي' },
      intro: {
        en: 'The kidney ascends and rotates while remnants of the urachus, processus vaginalis, and gubernaculum explain a string of surgical lesions: horseshoe kidney, urachal anomalies, hydrocele/indirect hernia, and the undescended testis.',
        ar: 'تصعد الكلية وتدور بينما تفسّر بقايا الأوراك والنتوء المهبلي والمِقْوَد سلسلة آفات جراحية: الكلية الحدوية، تشوّهات الأوراك، القيلة المائية/الفتق غير المباشر، والخصية الهاجرة.'
      },
      blocks: [
        {
          type: 'card', hy: '★ صعود الكلية ودورانها',
          title: { en: 'Kidney ascent & horseshoe kidney', ar: 'صعود الكلية والكلية الحدوية' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: 'The definitive kidney = <strong>metanephros</strong>: the <strong>ureteric bud</strong> (from the mesonephric/Wolffian duct) induces the <strong>metanephric blastema</strong> → collecting system (bud → ureter, pelvis, calyces, collecting ducts) and nephrons (blastema → glomerulus to DCT).', ar: 'الكلية النهائية = <strong>الكلية التالية (metanephros)</strong>: يُحرّض <strong>البرعم الحالبي</strong> (من قناة منتصف الكلية/Wolff) <strong>الأرومة الكلوية التالية</strong> → الجهاز الجامع (البرعم → الحالب، الحويضة، الكؤوس، القنوات الجامعة) والنفرونات (الأرومة → الكبيبة حتى الأنبوب الملتوي البعيد).' },
              { en: 'The kidneys form in the pelvis and <strong>ascend to L1–L3</strong>, taking blood supply sequentially from progressively higher vessels (lower vessels normally regress → <strong>accessory renal arteries</strong> if they persist). They also <strong>rotate 90° medially</strong> so the hilum faces anteromedially.', ar: 'تتكوّن الكلى في الحوض و<strong>تصعد إلى L1–L3</strong>، آخذةً ترويتها تباعاً من أوعية أعلى فأعلى (الأوعية السفلى تضمر عادةً → <strong>شرايين كلوية إضافية</strong> إن بقيت). كما <strong>تدور 90° إنسياً</strong> فيتّجه نَقير الكلية (hilum) أمامياً وإنسياً.' },
              { en: '<strong>Horseshoe kidney:</strong> lower poles fuse; ascent is <strong>arrested by the inferior mesenteric artery (IMA)</strong> root, so it sits low. Associated with Turner syndrome, ↑ureteropelvic-junction obstruction, stones, infection, and Wilms tumor risk.', ar: '<strong>الكلية الحدوية:</strong> يندمج القطبان السفليان؛ ويُوقَف الصعود عند جذر <strong>الشريان المساريقي السفلي (IMA)</strong>، فتقع منخفضة. تُرافِق متلازمة تيرنر، و↑انسداد الوصل الحويضي الحالبي، الحصيات، الإنتان، وخطر ورم ويلمز.' }
            ]}
          ]
        },
        {
          type: 'info-box', variant: 'info', hy: '★★ ازدواج الحالب وقاعدة Weigert-Meyer',
          html: {
            en: '<strong>Ureteric (collecting-system) duplication:</strong> if the <strong>ureteric bud splits</strong>, a kidney drains by <strong>two ureters</strong>. An <em>incomplete (bifid) duplication</em> = two ureters that <strong>unite before reaching the bladder</strong> (a single common orifice); a <em>complete duplex system</em> = <strong>two separate ureters with two separate bladder orifices</strong>. The orientation is fixed by the <strong>Weigert-Meyer rule:</strong> the <strong>UPPER-pole ureter inserts ectopically — more inferomedial (caudal) in the bladder, or even below the bladder neck</strong> — and is the one prone to <strong>ureterocele and obstruction</strong>; the <strong>LOWER-pole ureter inserts orthotopically (higher/more lateral)</strong> with a short intramural tunnel, making it prone to <strong>vesicoureteral reflux</strong>. Memory hook: <em>upper pole = obstruction (ectopic/ureterocele); lower pole = reflux</em>.',
            ar: '<strong>ازدواج الحالب (ازدواج الجهاز الجامع):</strong> إذا <strong>انقسم البرعم الحالبي</strong> صرّفت الكلية بـ<strong>حالبين</strong>. والازدواج <em>الناقص (المتشعّب bifid)</em> = حالبان <strong>يتّحدان قبل بلوغ المثانة</strong> (فُتحة مشتركة واحدة)؛ والجهاز <em>المزدوج التامّ (complete duplex)</em> = <strong>حالبان منفصلان بفُتحتين مثانيّتين منفصلتين</strong>. ويُحدِّد الاتجاهَ <strong>قاعدة Weigert-Meyer:</strong> حالب <strong>القطب العلوي ينغرس هاجراً — أكثر أسفلَ وإنسياً (ذيلياً) في المثانة أو حتى أسفل عنق المثانة</strong> — وهو المعرّض لـ<strong>القيلة الحالبية (ureterocele) والانسداد</strong>؛ بينما حالب <strong>القطب السفلي ينغرس في موضعه الطبيعي (أعلى/أكثر وحشيةً)</strong> بنفق داخل جداري قصير فيصير معرّضاً لـ<strong>الجَزْر المثاني الحالبي (reflux)</strong>. حيلة للحفظ: <em>القطب العلوي = انسداد (هاجر/قيلة)؛ القطب السفلي = جزر</em>.'
          }
        },
        {
          type: 'info-box', variant: 'warning', hy: '★ بقايا الأوراك والمُحّ',
          html: {
            en: '<strong>Urachus</strong> (allantois remnant) connects the bladder dome to the umbilicus; it normally becomes the <strong>median umbilical ligament</strong>. Persistence → <strong>patent urachus</strong> (urine from umbilicus), <strong>urachal cyst</strong>, <strong>urachal sinus</strong> (umbilical end open), or <strong>vesicourachal diverticulum</strong> (bladder end open) — and urachal remnants carry adenocarcinoma risk. <strong>Contrast with vitelline (omphalomesenteric) duct remnants</strong> (connect ileum to yolk sac) → Meckel diverticulum, omphalomesenteric fistula, etc. Tip: <em>urachal</em> = bladder↔umbilicus; <em>vitelline</em> = ileum↔umbilicus.',
            ar: '<strong>الأوراك (urachus)</strong> (بقية اللَّقانس) يصل قبّة المثانة بالسُّرّة؛ ويصير عادةً <strong>الرباط السُّرّي المتوسّط</strong>. وبقاؤه → <strong>أوراك سالك</strong> (بول من السُّرّة)، <strong>كيس أوراكي</strong>، <strong>جيب أوراكي</strong> (نهايته السُّرّية مفتوحة)، أو <strong>رتج مثاني أوراكي</strong> (نهايته المثانية مفتوحة) — وبقايا الأوراك تحمل خطر سرطانة غُدّية. و<strong>قارِنه ببقايا القناة المُحّية (السُّرّية المساريقية)</strong> (تصل اللفائفي بكيس المح) → رتج ميكل، ناسور سُرّي مساريقي، إلخ. حيلة للحفظ: <em>الأوراكي (urachal)</em> يصل المثانة بالسُّرّة؛ <em>المُحّي (vitelline)</em> يصل اللفائفي بالسُّرّة.'
          }
        },
        {
          type: 'card', hy: '★★ النتوء المهبلي ونزول الخصية',
          title: { en: 'Processus vaginalis & testicular descent', ar: 'النتوء المهبلي ونزول الخصية' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: 'The testis descends from the posterior abdominal wall guided by the <strong>gubernaculum</strong>, preceded by a peritoneal pouch — the <strong>processus vaginalis</strong> — through the inguinal canal into the scrotum (transinguinal in the 7th–9th months). The processus normally <strong>obliterates</strong>, leaving the tunica vaginalis around the testis.', ar: 'تنزل الخصية من الجدار البطني الخلفي موجّهةً بـ<strong>المِقْوَد (gubernaculum)</strong>، يسبقها جيب صفاقي — <strong>النتوء المهبلي</strong> — عبر القناة الإربية إلى الصفن (عبر الإربية في الأشهر 7–9). ويُطمَس النتوء عادةً، تاركاً الغلالة المهبلية حول الخصية.' },
              { en: '<strong>Patent processus vaginalis → indirect inguinal hernia</strong> (bowel) and/or <strong>communicating hydrocele</strong> (peritoneal fluid). A <strong>non-communicating (simple) hydrocele</strong> is fluid trapped within the tunica with a closed processus. <strong>Encysted hydrocele of the cord</strong> = a sequestered segment. This is why indirect hernia is fundamentally a <em>congenital</em> lesion even when it presents in adults.', ar: '<strong>بقاء النتوء المهبلي → فتق إربي غير مباشر</strong> (أمعاء) و/أو <strong>قيلة مائية متّصلة</strong> (سائل صفاقي). و<strong>القيلة المائية غير المتّصلة (البسيطة)</strong> سائل محبوس داخل الغلالة مع نتوء مغلق. و<strong>قيلة الحبل المتكيّسة</strong> = قطعة معزولة. ولهذا فالفتق غير المباشر آفة <em>خلقية</em> جوهرياً حتى لو ظهر في البالغين.' },
              { en: '<strong>Cryptorchidism (undescended testis):</strong> testis arrested along its path (most commonly in the inguinal canal). Risks: <strong>infertility, ↑germ-cell tumor (seminoma), torsion, associated indirect hernia</strong>. <strong>Orchiopexy by ~6–12 months</strong> reduces (does not eliminate) malignancy risk and improves fertility; it also relocates the testis to a palpable position for cancer surveillance.', ar: '<strong>الخصية الهاجرة (cryptorchidism):</strong> توقّف الخصية على مسارها (الأشيع في القناة الإربية). المخاطر: <strong>عقم، ↑ورم الخلايا الجنسية (المنوية/seminoma)، انفتال، فتق غير مباشر مرافق</strong>. و<strong>تثبيت الخصية بعمر ~6–12 شهراً</strong> يُنقِص (لا يُلغي) خطر الخباثة ويحسّن الخصوبة؛ كما يعيدها إلى موضع مجسوس لمراقبة السرطان.' },
              { en: '<strong>Cremasteric reflex & testicular torsion:</strong> stroking the inner thigh elevates the testis — afferent limb via the <strong>ilioinguinal/femoral branch of the genitofemoral</strong>, efferent (motor to cremaster) via the <strong>genital branch of the genitofemoral (L1–L2)</strong>. Normally the tunica vaginalis covers only the anterior testis, anchoring it; in the <strong>“bell-clapper” deformity</strong> the tunica invests the testis circumferentially (including the cord), leaving it to hang freely and <strong>rotate within the tunica → intravaginal torsion</strong>. Torsion classically presents with sudden pain, a high-riding transverse testis, and an <strong>absent cremasteric reflex</strong> — and because the anomaly is usually <em>bilateral</em>, the contralateral testis is fixed at the same operation.', ar: '<strong>المنعكس المُعلِّق وانفتال الخصية:</strong> ملامسة باطن الفخذ ترفع الخصية — الذراع الواردة عبر <strong>الحرقفي الإربي/الفرع الفخذي للتناسلي الفخذي</strong>، والصادرة (الحركية للمُعلِّقة) عبر <strong>الفرع التناسلي للعصب التناسلي الفخذي (L1–L2)</strong>. وعادةً تغطّي الغلالة المهبلية مقدّم الخصية فقط فتثبّتها؛ وفي <strong>تشوّه «رنّاسة الجرس» (bell-clapper)</strong> تُحيط الغلالة بالخصية محيطياً (مع الحبل)، فتتدلّى حرّةً و<strong>تدور داخل الغلالة → انفتال داخل الغلالة</strong>. ويتظاهر الانفتال كلاسيكياً بألم مفاجئ وخصية مرتفعة معترضة و<strong>غياب المنعكس المُعلِّق</strong> — ولأن التشوّه <em>ثنائي الجانب</em> عادةً، تُثبَّت الخصية المقابلة في العملية نفسها.' }
            ]}
          ]
        },
        {
          type: 'card', hy: '★★ الأقنية التناسلية: Wolffian مقابل Müllerian',
          title: { en: 'Internal genital ducts: Wolffian vs Müllerian', ar: 'الأقنية التناسلية الباطنة: Wolffian مقابل Müllerian' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: 'Early embryos have <strong>both</strong> sets of paired ducts: the <strong>mesonephric (Wolffian)</strong> and the <strong>paramesonephric (Müllerian)</strong> ducts. Sexual differentiation decides which set persists.', ar: 'يملك الجنين الباكر <strong>كلتا</strong> مجموعتي الأقنية المزدوجة: <strong>متوسّطة الكلية (Wolffian)</strong> و<strong>المُجاورة لمتوسّطة الكلية (Müllerian)</strong>. ويحدّد التمايز الجنسي أيّ مجموعة تبقى.' },
              { en: '<strong>Male:</strong> the <strong>SRY</strong> gene drives the gonad to a testis; <strong>Sertoli cells secrete anti-Müllerian hormone (AMH/MIS)</strong> → the <strong>Müllerian ducts regress</strong>, while <strong>Leydig-cell testosterone</strong> stabilizes the Wolffian ducts → <strong>epididymis, vas deferens, seminal vesicle, and ejaculatory duct</strong> (mnemonic <em>“SEVE”</em>).', ar: '<strong>الذكر:</strong> يدفع جين <strong>SRY</strong> المنسل إلى خصية؛ و<strong>خلايا Sertoli تفرز الهرمون المضادّ لمولر (AMH/MIS)</strong> → <strong>تضمر أقنية Müllerian</strong>، بينما <strong>تستوستيرون خلايا Leydig</strong> يثبّت أقنية Wolffian → <strong>البربخ والأسهر والحويصل المنوي والقناة القاذفة</strong>.' },
              { en: '<strong>Female:</strong> with no SRY (and no AMH/testosterone), the <strong>Wolffian ducts regress</strong> and the <strong>Müllerian ducts persist</strong> → <strong>fallopian tubes, uterus, cervix, and upper third of the vagina</strong>. Müllerian fusion defects → uterine anomalies (e.g., bicornuate/septate uterus); persistent AMH deficiency in a male → persistent Müllerian duct syndrome.', ar: '<strong>الأنثى:</strong> بغياب SRY (وغياب AMH/التستوستيرون)، <strong>تضمر أقنية Wolffian</strong> و<strong>تبقى أقنية Müllerian</strong> → <strong>البوقان والرحم وعنق الرحم والثلث العلوي من المهبل</strong>. وعيوب اندماج Müllerian → تشوّهات رحمية (مثل الرحم ذي القرنين/المُحجَّب)؛ وعوز AMH المستمر في الذكر → متلازمة بقاء قناة مولر.' }
            ]}
          ]
        },
        {
          type: 'info-box', variant: 'warning', hy: '★ المثانة والمثلث والإحليل',
          html: {
            en: '<strong>Lower GU origin:</strong> the <strong>bladder</strong> develops from the <strong>urogenital sinus</strong> and is <strong>endoderm-lined</strong>, but its <strong>trigone</strong> is derived from the <strong>incorporated caudal mesonephric (Wolffian) ducts → mesoderm</strong>. In the male, the <strong>prostatic and membranous urethra</strong> come from the urogenital sinus, while the <strong>penile (spongy) urethra</strong> forms by fusion of the <strong>urogenital (urethral) folds</strong>; the <strong>glanular tip</strong> is ectodermal. <strong>Hypospadias</strong> = failure of urethral-fold fusion → <strong>ventral</strong> meatus; <strong>epispadias</strong> = a <strong>dorsal</strong> meatus on the bladder-exstrophy–epispadias spectrum. <em>Never circumcise a hypospadias</em> — the foreskin is needed for repair.',
            ar: '<strong>منشأ الجهاز البولي التناسلي السفلي:</strong> تتطوّر <strong>المثانة</strong> من <strong>الجيب البولي التناسلي</strong> و<strong>مبطّنة بالأديم الباطن</strong>، لكن <strong>مثلثها (trigone)</strong> مشتقّ من <strong>اندماج الأقنية متوسّطة الكلية (Wolffian) الذيلية → أديم متوسّط</strong>. وفي الذكر يأتي <strong>الإحليل البروستاتي والغشائي</strong> من الجيب البولي التناسلي، بينما يتكوّن <strong>الإحليل القضيبي (الإسفنجي)</strong> باندماج <strong>الطيّات البولية التناسلية (الإحليلية)</strong>؛ و<strong>طرف الحشفة</strong> ظاهري المنشأ. و<strong>المبال التحتي (hypospadias)</strong> = فشل اندماج الطيّة الإحليلية → فُتحة <strong>بطنية</strong>؛ و<strong>المبال الفوقي (epispadias)</strong> = فُتحة <strong>ظهرية</strong> ضمن طيف انقلاب المثانة–المبال الفوقي. و<em>لا تختن المبال التحتي أبداً</em> — فالقلفة لازمة للإصلاح.'
          }
        }
      ]
    },

    /* ===================== 6) التروية والبابي ===================== */
    {
      id: 'git-blood',
      title: { en: 'GI Blood Supply, Watersheds & Portal System', ar: 'التروية الهضمية ومناطق المفترق والجهاز البابي' },
      intro: {
        en: 'Each embryologic gut segment keeps its artery into adult life; the boundaries between territories are ischemia-prone watershed zones, and the portal venous system creates the portosystemic anastomoses that decompress in portal hypertension.',
        ar: 'يحتفظ كل قطعة معوية جنينية بشريانها في الحياة البالغة؛ والحدود بين الأقاليم مناطق مفترق (watershed) معرّضة للإقفار، والجهاز الوريدي البابي يُنشئ المفاغرات البابية الجهازية التي تتفرّغ في فرط الضغط البابي.'
      },
      blocks: [
        {
          type: 'table', hy: '★ المعى وشريانه ومستواه',
          caption: { en: 'Gut segment → artery (vertebral level)', ar: 'القطعة المعوية ← الشريان (المستوى الفقري)' },
          headers: [ { en: 'Segment', ar: 'القطعة' }, { en: 'Extent', ar: 'الامتداد' }, { en: 'Artery (level)', ar: 'الشريان (المستوى)' } ],
          rows: [
            [ { en: 'Foregut', ar: 'الأمامي' }, { en: 'Esophagus → 2nd duodenum (to major papilla) + liver, pancreas, spleen', ar: 'المريء → العفج الثاني (حتى الحُليمة الكبرى) + الكبد، البنكرياس، الطحال' }, { en: 'Celiac trunk (T12)', ar: 'الجذع البطني (T12)' } ],
            [ { en: 'Midgut', ar: 'المتوسّط' }, { en: 'Distal duodenum → proximal 2/3 transverse colon', ar: 'العفج البعيد → ثُلثا القولون المستعرض القريبان' }, { en: 'SMA (L1)', ar: 'المساريقي العلوي (L1)' } ],
            [ { en: 'Hindgut', ar: 'الخلفي' }, { en: 'Distal 1/3 transverse colon → upper anal canal (to dentate line)', ar: 'ثُلث القولون المستعرض البعيد → أعلى القناة الشرجية (حتى الخط المسنّن)' }, { en: 'IMA (L3)', ar: 'المساريقي السفلي (L3)' } ]
          ]
        },
        {
          type: 'table', hy: '★ فروع الجذع البطني والمساريقيين',
          caption: { en: 'Named branches you must know', ar: 'الفروع المُسمّاة الواجب معرفتها' },
          headers: [ { en: 'Trunk', ar: 'الجذع' }, { en: 'Major branches', ar: 'الفروع الرئيسية' } ],
          rows: [
            [ { en: 'Celiac trunk', ar: 'الجذع البطني' }, { en: 'Left gastric · splenic (→ short gastrics, left gastroepiploic) · common hepatic (→ proper hepatic, gastroduodenal, right gastric)', ar: 'المعدي الأيسر · الطحالي (→ المعدية القصيرة، المعدي الثربي الأيسر) · الكبدي المشترك (→ الكبدي الأصيل، المعدي العفجي، المعدي الأيمن)' } ],
            [ { en: 'SMA', ar: 'المساريقي العلوي' }, { en: 'Inferior pancreaticoduodenal · jejunal & ileal · ileocolic · right colic · middle colic', ar: 'البنكرياسي العفجي السفلي · الصائمية واللفائفية · اللفائفي القولوني · القولوني الأيمن · القولوني الأوسط' } ],
            [ { en: 'IMA', ar: 'المساريقي السفلي' }, { en: 'Left colic · sigmoid branches · superior rectal (its terminal continuation)', ar: 'القولوني الأيسر · الفروع السينية · المستقيمي العلوي (استمراره النهائي)' } ]
          ]
        },
        {
          type: 'info-box', variant: 'info', hy: '★ تفاصيل تروية عالية العائد',
          html: {
            en: '<strong>Duodenal watershed marks the foregut–midgut junction:</strong> the transition lies at the <strong>major duodenal papilla (2nd part)</strong>, and the duodenum is fed from <strong>both</strong> sides of that line — the <strong>gastroduodenal → superior pancreaticoduodenal artery (from the celiac/foregut)</strong> above, and the <strong>inferior pancreaticoduodenal artery (from the SMA/midgut)</strong> below — the two arcades anastomosing around the pancreatic head. <strong>Splenic artery pearls:</strong> it is the <strong>most tortuous branch of the celiac trunk</strong> and the <strong>most common site of a splanchnic (visceral) artery aneurysm</strong> — a high-yield association, with rupture risk rising in pregnancy.',
            ar: '<strong>مفترق العفج يُعلّم وصل المعى الأمامي–المتوسّط:</strong> يقع الانتقال عند <strong>الحُليمة العفجية الكبرى (الجزء الثاني)</strong>، والعفج يُغذّى من <strong>جانبَي</strong> هذا الخط — <strong>المعدي العفجي ← الشريان البنكرياسي العفجي العلوي (من البطني/الأمامي)</strong> أعلاه، و<strong>الشريان البنكرياسي العفجي السفلي (من SMA/المتوسّط)</strong> أسفله — ويتفاغر القوسان حول رأس البنكرياس. <strong>لآلئ الشريان الطحالي:</strong> هو <strong>أكثر فروع الجذع البطني تعرّجاً</strong> و<strong>أشيع موضع لأمّ دم شريانية حشوية (splanchnic)</strong> — ترابط عالي العائد، ويرتفع خطر تمزّقها في الحمل.'
          }
        },
        {
          type: 'info-box', variant: 'danger', hy: '★★ متلازمات انضغاط الأوعية الحشوية',
          html: {
            en: '<strong>Vascular compression syndromes of the foregut/midgut vessels (the natural complement to the splenic-aneurysm pearl):</strong> ① <strong>Median arcuate ligament syndrome (MALS / Dunbar syndrome)</strong> — the <strong>median arcuate ligament of the diaphragm extrinsically compresses the celiac axis</strong> (worst in expiration as the ligament rides up). It presents with <strong>postprandial epigastric pain, weight loss, and an epigastric bruit</strong>; lateral angiography/CTA shows a characteristic <strong>“hooked,” superiorly indented celiac origin</strong> that improves on inspiration. Treatment is release of the ligament (often laparoscopic) ± celiac revascularization. ② <strong>Superior mesenteric artery syndrome (SMA / Wilkie syndrome)</strong> — the <strong>third (transverse) part of the duodenum is trapped and compressed in the aortomesenteric angle</strong> when that angle narrows (loss of the cushioning mesenteric fat after <strong>rapid weight loss, prolonged supine immobilization, or a body cast</strong>). It causes a <strong>high (proximal) small-bowel obstruction</strong> — postprandial epigastric pain, bilious vomiting, early satiety — relieved in the left-lateral/prone or knee-chest position; treat first with nutritional restoration (rebuild the fat pad), then surgery (duodenojejunostomy) if refractory.',
            ar: '<strong>متلازمات انضغاط أوعية المعى الأمامي/المتوسّط (المُكمِّل الطبيعي للؤلؤة أمّ دم الطحال):</strong> ① <strong>متلازمة الرباط القوسي الناصف (MALS / متلازمة Dunbar)</strong> — يضغط <strong>الرباط القوسي الناصف للحجاب الجذعَ البطني (celiac) ضغطاً خارجياً</strong> (أشدّه في الزفير حين يرتفع الرباط). تتظاهر بـ<strong>ألم شُرسوفي بعد الطعام ونقص وزن ونفخة شُرسوفية (bruit)</strong>؛ ويُظهر التصوير الوعائي الجانبي/CTA <strong>منشأ الجذع البطني «المعقوف» المُنخمَص علوياً</strong> الذي يتحسّن في الشهيق. والعلاج تحرير الرباط (غالباً بالتنظير) ± إعادة تروية الجذع البطني. ② <strong>متلازمة الشريان المساريقي العلوي (SMA / متلازمة Wilkie)</strong> — يُحتبَس <strong>الجزء الثالث (المعترض) من العفج ويُضغَط في الزاوية الأبهرية المساريقية</strong> حين تضيق تلك الزاوية (فقدان الوسادة الشحمية المساريقية بعد <strong>نقص وزن سريع أو استلقاء مطوّل أو جبيرة جذعية</strong>). فتسبّب <strong>انسداداً عالياً (قريباً) للأمعاء الدقيقة</strong> — ألم شُرسوفي بعد الطعام وإقياء صفراوي وشبع باكر — يخفّ في وضع الاضطجاع الجانبي الأيسر/الانبطاح أو وضع الركبة-الصدر؛ ويُعالَج أولاً بالاستعادة التغذوية (إعادة بناء الوسادة الشحمية)، ثم بالجراحة (مفاغرة عفجية صائمية) إن كان عَنوداً.'
          }
        },
        {
          type: 'info-box', variant: 'warning', hy: '★★ مناطق المفترق والمفاغرات',
          html: {
            en: '<strong>Watershed (ischemia-prone) zones:</strong> the <strong>splenic flexure = Griffith point</strong> (SMA↔IMA junction, via the marginal artery) and the <strong>rectosigmoid = Sudeck point</strong> (IMA↔superior rectal). The <strong>marginal artery of Drummond</strong> is the continuous peripheral arcade linking SMA and IMA along the colon; the more central, variable <strong>arc of Riolan (meandering mesenteric artery)</strong> is a collateral that enlarges when SMA or IMA is occluded. <strong>Ischemic colitis classically strikes the splenic flexure</strong> (low-flow/watershed), sparing the rectum (dual systemic supply). Acute mesenteric ischemia (SMA embolus) → “pain out of proportion to exam.” Mechanistically the splenic flexure is vulnerable because it is exactly where the <strong>embryologic SMA and IMA territories abut</strong>, and the <strong>marginal artery of Drummond is frequently thin or discontinuous there (Griffith point)</strong>, so it cannot always carry collateral flow across the join.',
            ar: '<strong>مناطق المفترق (المعرّضة للإقفار):</strong> <strong>الزاوية الطحالية = نقطة Griffith</strong> (ملتقى SMA↔IMA عبر الشريان الهامشي) و<strong>الوصل المستقيمي السيني = نقطة Sudeck</strong> (IMA↔المستقيمي العلوي). و<strong>شريان Drummond الهامشي</strong> هو القوس المحيطي المتّصل الذي يربط SMA وIMA على طول القولون؛ و<strong>قوس Riolan (الشريان المساريقي المتعرّج)</strong> الأكثر مركزيةً وتبايناً وهو ضمانة (collateral) تتوسّع عند انسداد SMA أو IMA. و<strong>التهاب القولون الإقفاري يضرب الزاوية الطحالية كلاسيكياً</strong> (تدفّق منخفض/مفترق)، ويُجنَّب المستقيم (تروية جهازية مزدوجة). والإقفار المساريقي الحاد (صِمّة SMA) → «ألم لا يتناسب مع الفحص». وآلياً تكون الزاوية الطحالية ضعيفة لأنها بالضبط حيث <strong>يلتقي إقليما SMA وIMA الجنينيان</strong>، وحيث يكون <strong>شريان Drummond الهامشي رفيعاً أو متقطّعاً غالباً (نقطة Griffith)</strong>، فلا يستطيع دوماً نقل التروية الضمانية عبر الملتقى.'
          }
        },
        {
          type: 'card', hy: '★ القناة الشرجية — خط مزدوج',
          title: { en: 'Anal canal — the dual line', ar: 'القناة الشرجية — الخط المزدوج' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: 'The <strong>dentate (pectinate) line</strong> marks the hindgut↔proctodeum junction. <strong>Above:</strong> columnar epithelium, visceral (autonomic) innervation (insensate), superior rectal artery (IMA), drains to <strong>portal</strong> vein, internal hemorrhoids (painless), lymph to internal iliac/para-aortic.', ar: 'يُعلّم <strong>الخط المسنّن (pectinate)</strong> ملتقى الخلفي↔المذرق. <strong>أعلاه:</strong> ظهارة عمودية، تعصيب حشوي (ذاتي) (غير حسّاس)، الشريان المستقيمي العلوي (IMA)، تصريف إلى الوريد <strong>البابي</strong>، بواسير داخلية (غير مؤلمة)، لمف إلى الحرقفي الباطن/جانب الأبهر.' },
              { en: '<strong>Below the dentate line:</strong> stratified squamous (modified) epithelium, somatic (inferior rectal/pudendal) innervation (painful), inferior rectal artery (internal pudendal), drains to <strong>systemic</strong> (inferior vena cava), external hemorrhoids (painful), lymph to <strong>superficial inguinal</strong> nodes. This is a classic exam map.', ar: '<strong>أسفل الخط المسنّن:</strong> ظهارة حرشفية طبقية (مُحوّرة)، تعصيب جسدي (المستقيمي السفلي/الفرجي) (مؤلم)، الشريان المستقيمي السفلي (الفرجي الباطن)، تصريف إلى الدوران الجهازي (الأوردة المستقيمية الوسطى/السفلية ← الوريد الحرقفي الباطن ← الحرقفي المشترك ← الأجوف السفلي)، بواسير خارجية (مؤلمة)، لمف إلى العقد <strong>الإربية السطحية</strong>. وهذه خريطة امتحانية كلاسيكية.' },
              { en: '<strong>Anal sphincter complex:</strong> the <strong>internal anal sphincter (IAS)</strong> is <em>involuntary smooth muscle</em> — the thickened distal continuation of the rectal <strong>inner circular</strong> layer — and provides most resting tone. The <strong>external anal sphincter (EAS)</strong> is <em>voluntary skeletal muscle</em> supplied by the <strong>inferior rectal branch of the pudendal nerve</strong>. The <strong>puborectalis</strong> sling of the levator ani pulls the anorectum forward to create the <strong>anorectal angle</strong>, a key continence mechanism; dividing it (e.g., a high fistulotomy) risks incontinence.', ar: '<strong>مُعقَّد المعصرات الشرجية:</strong> <strong>المعصرة الشرجية الباطنة (IAS)</strong> <em>عضل أملس لاإرادي</em> — وهي الاستمرار البعيد المتثخّن للطبقة <strong>الدائرية الداخلية</strong> للمستقيم — وتوفّر معظم المُقوّية الراحية. و<strong>المعصرة الشرجية الظاهرة (EAS)</strong> <em>عضل هيكلي إرادي</em> يُعصّبه <strong>الفرع المستقيمي السفلي من العصب الفرجي</strong>. وحلقة <strong>العانية المستقيمية (puborectalis)</strong> من الرافعة الشرجية تسحب الشرج-المستقيم أماماً لتُحدِث <strong>الزاوية الشرجية المستقيمية</strong>، وهي آلية محورية للتحكّم؛ وقطعها (مثلاً في بَضع ناسور عالٍ) يُخاطر بسلس البراز.' }
            ]}
          ]
        },
        {
          type: 'card', highlight: true, hy: '★★ الجهاز البابي والمفاغرات',
          title: { en: 'Portal system & portosystemic anastomoses', ar: 'الجهاز البابي والمفاغرات البابية الجهازية' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: 'The <strong>portal vein</strong> forms <strong>behind the neck of the pancreas</strong> from the <strong>splenic vein + superior mesenteric vein</strong>; the <strong>inferior mesenteric vein usually joins the splenic vein</strong>. The portal vein carries nutrient-rich, relatively oxygen-poor (only partially deoxygenated) blood to the liver (no valves); it supplies ~75% of hepatic blood flow and still delivers roughly half of the liver’s oxygen.', ar: 'يتشكّل <strong>الوريد البابي</strong> <strong>خلف عنق البنكرياس</strong> من <strong>الوريد الطحالي + المساريقي العلوي</strong>؛ و<strong>المساريقي السفلي يصبّ عادةً في الطحالي</strong>. ويحمل البابي دماً غنياً بالمغذّيات منخفض الأكسجة نسبياً (منزوع الأكسجين جزئياً فقط) إلى الكبد (بلا صمّامات)؛ ويوفّر ~75% من جريان الدم الكبدي ومع ذلك يُورِّد نحو نصف أكسجين الكبد.' },
              { en: '<strong>Portosystemic anastomoses (varices in portal hypertension):</strong> ① <strong>esophageal</strong> (left gastric ↔ azygos) → esophageal varices; ② <strong>rectal</strong> (superior rectal ↔ middle/inferior rectal) → anorectal varices (distinct from hemorrhoids); ③ <strong>periumbilical</strong> (paraumbilical veins via a recanalized umbilical vein ↔ epigastrics) → <strong>caput medusae</strong>; ④ <strong>retroperitoneal</strong> (veins of Retzius) and bare-area/Sappey collaterals.', ar: '<strong>المفاغرات البابية الجهازية (الدوالي في فرط الضغط البابي):</strong> ① <strong>مريئية</strong> (المعدي الأيسر ↔ الأزيغوس) → دوالي مريئية؛ ② <strong>مستقيمية</strong> (المستقيمي العلوي ↔ الأوسط/السفلي) → دوالي شرجية مستقيمية (تختلف عن البواسير)؛ ③ <strong>حول السُّرّة</strong> (الأوردة جانب السُّرّة عبر وريد سُرّي مُعاد التقنية ↔ الشُّرسوفية) → <strong>رأس الميدوزا</strong>؛ ④ <strong>خلف صفاقية</strong> (أوردة Retzius) وضمانات المنطقة العارية/Sappey.' },
              { en: '<strong>Clinical thread:</strong> portal hypertension (most often cirrhosis) raises pressure across these connections → variceal bleeding, ascites, splenomegaly, caput medusae. TIPS or shunts decompress the portal system into the systemic circulation.', ar: '<strong>خيط سريري:</strong> فرط الضغط البابي (غالباً تشمّع) يرفع الضغط عبر هذه الوصلات → نزف الدوالي، حَبَن، ضخامة طحال، رأس ميدوزا. وTIPS أو المجازات تفرّغ الجهاز البابي إلى الدوران الجهازي.' }
            ]}
          ]
        }
      ]
    },

    /* ===================== 7) جدار البطن والإربية ===================== */
    {
      id: 'abdwall',
      title: { en: 'Abdominal Wall & Inguinal Canal', ar: 'جدار البطن والقناة الإربية' },
      intro: {
        en: 'A precise grasp of the layered abdominal wall, the inguinal canal, Hesselbach triangle, and the preperitoneal spaces underlies hernia repair and the safe placement of incisions and laparoscopic ports.',
        ar: 'الإلمام الدقيق بطبقات جدار البطن والقناة الإربية ومثلث Hesselbach والمسافات قبل الصفاقية أساسٌ لإصلاح الفتوق ووضع الشقوق ومنافذ التنظير بأمان.'
      },
      blocks: [
        {
          type: 'table', hy: '★ طبقات جدار البطن الأمامي',
          caption: { en: 'Layers of the anterolateral abdominal wall', ar: 'طبقات جدار البطن الأمامي الوحشي' },
          headers: [ { en: 'Layer', ar: 'الطبقة' }, { en: 'Note', ar: 'ملاحظة' } ],
          rows: [
            [ { en: 'Skin → Camper fascia (fatty) → Scarpa fascia (membranous)', ar: 'الجلد → لفافة Camper (دهنية) → لفافة Scarpa (غشائية)' }, { en: 'Scarpa continues as Colles fascia in the perineum & dartos in scrotum (urine tracking in urethral rupture)', ar: 'تتمادى Scarpa كلفافة Colles في العجان ولفافة دارتوس (dartos) في الصفن (تتبّع البول في تمزّق الإحليل)' } ],
            [ { en: 'External oblique → internal oblique → transversus abdominis', ar: 'المائلة الظاهرة → المائلة الباطنة → المعترضة البطنية' }, { en: 'Aponeuroses form the rectus sheath; lower EO aponeurosis → inguinal ligament', ar: 'صفاقاتها تُشكّل غمد المستقيمة؛ صفاق المائلة الظاهرة السفلي → الرباط الإربي' } ],
            [ { en: 'Transversalis fascia → preperitoneal fat → peritoneum', ar: 'اللفافة المعترضة → الشحم قبل الصفاقي → الصفاق' }, { en: 'Transversalis fascia = the floor of the inguinal canal & the deep ring opening', ar: 'اللفافة المعترضة = أرضية القناة الإربية وفتحة الحلقة العميقة' } ],
            [ { en: 'Rectus abdominis + linea alba / linea semilunaris', ar: 'المستقيمة البطنية + الخط الأبيض / الخط الهلالي' }, { en: 'Arcuate (semicircular) line: below it, all aponeuroses pass anterior to rectus → posterior sheath deficient (Spigelian hernia near semilunar line)', ar: 'الخط القوسي (نصف الدائري): تحته تمرّ كل الصفاقات أمام المستقيمة → الغمد الخلفي ناقص (فتق Spigel قرب الخط الهلالي)' } ]
          ]
        },
        {
          type: 'info-box', variant: 'info', hy: '★ الأوعية الشُّرسوفية وورم غمد المستقيمة',
          html: {
            en: '<strong>Epigastric arcade & rectus sheath hematoma:</strong> the <strong>inferior epigastric artery (from the external iliac)</strong> ascends in the rectus sheath and <strong>anastomoses with the superior epigastric artery (terminal branch of the internal thoracic/mammary)</strong>, giving the rectus a vertical dual blood supply. This arcade is the vascular basis of the <strong>TRAM and (perforator-based) DIEP flaps</strong> used in breast reconstruction. Rupture of an epigastric vessel — often after coughing, anticoagulation, or a low injection — causes a <strong>rectus sheath hematoma</strong>; <strong>below the arcuate line</strong> there is no posterior sheath, so blood can spread freely and a large hematoma may mimic an acute abdomen (a tender mass that does not cross the midline, with a positive Fothergill sign).',
            ar: '<strong>قوس الشُّرسوفية وورم غمد المستقيمة الدموي:</strong> يصعد <strong>الشريان الشُّرسوفي السفلي (من الحرقفي الظاهر)</strong> في غمد المستقيمة و<strong>يتفاغر مع الشريان الشُّرسوفي العلوي (الفرع النهائي للصدري الباطن/الثديي)</strong>، فيمنح المستقيمة تروية مزدوجة شاقولية. وهذا القوس هو الأساس الوعائي لـ<strong>شريحتَي TRAM وDIEP (المعتمدة على الثاقبات)</strong> في إعادة بناء الثدي. وتمزّق وعاء شُرسوفي — غالباً بعد سعال أو تمييع دم أو حقنة منخفضة — يسبّب <strong>ورماً دموياً في غمد المستقيمة</strong>؛ و<strong>أسفل الخط القوسي</strong> لا يوجد غمد خلفي، فينتشر الدم بحرّية وقد يحاكي الورم الكبير بطناً حاداً (كتلة مؤلمة لا تعبر الخط الناصف، مع علامة Fothergill إيجابية).'
          }
        },
        {
          type: 'card', hy: '★★ القناة الإربية',
          title: { en: 'The inguinal canal', ar: 'القناة الإربية' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: '~4 cm oblique passage from the <strong>deep (internal) ring</strong> (a defect in transversalis fascia, lateral to the inferior epigastric vessels) to the <strong>superficial (external) ring</strong> (a defect in external oblique aponeurosis, above the pubic tubercle).', ar: 'ممرّ مائل ~4 سم من <strong>الحلقة العميقة (الباطنة)</strong> (عيب في اللفافة المعترضة، وحشي الأوعية الشُّرسوفية السفلية) إلى <strong>الحلقة السطحية (الظاهرة)</strong> (عيب في صفاق المائلة الظاهرة، فوق الحديبة العانية).' },
              { en: '<strong>Walls:</strong> <em>floor</em> = inguinal ligament (+ lacunar ligament medially); <em>roof</em> = arching internal oblique & transversus (conjoint tendon); <em>anterior wall</em> = external oblique aponeurosis (+ internal oblique laterally); <em>posterior wall</em> = transversalis fascia (+ conjoint tendon medially).', ar: '<strong>الجدران:</strong> <em>الأرضية</em> = الرباط الإربي (+ الرباط الجوبي إنسياً)؛ <em>السقف</em> = تقوّس المائلة الباطنة والمعترضة (الوتر المتلاصق)؛ <em>الجدار الأمامي</em> = صفاق المائلة الظاهرة (+ المائلة الباطنة وحشياً)؛ <em>الجدار الخلفي</em> = اللفافة المعترضة (+ الوتر المتلاصق إنسياً).' },
              { en: '<strong>Spermatic cord coverings</strong> (from canal layers): <em>internal spermatic fascia</em> (transversalis), <em>cremasteric muscle/fascia</em> (internal oblique), <em>external spermatic fascia</em> (external oblique). Cord contents: vas deferens, testicular/cremasteric/deferential arteries, pampiniform plexus, genital branch of genitofemoral nerve, lymphatics, processus vaginalis remnant.', ar: '<strong>أغلفة الحبل المنوي</strong> (من طبقات القناة): <em>اللفافة المنوية الباطنة</em> (المعترضة)، <em>العضلة/اللفافة المعلِّقة</em> (المائلة الباطنة)، <em>اللفافة المنوية الظاهرة</em> (المائلة الظاهرة). محتوى الحبل: الأسهر، الشرايين الخصوية/المعلِّقة/الأسهرية، الضفيرة المحلاقية، الفرع التناسلي من العصب التناسلي الفخذي (genital branch of genitofemoral n.)، اللمف، بقية النتوء المهبلي.' },
              { en: '<strong>In the FEMALE</strong> the inguinal canal transmits the <strong>round ligament of the uterus</strong> (ending in the labium majus) plus the <strong>ilioinguinal nerve</strong> and genital branch of the genitofemoral. A patent processus vaginalis in the female is the <strong>canal of Nuck</strong> → a <strong>hydrocele of the canal of Nuck</strong> or an indirect inguinal hernia.', ar: '<strong>في الأنثى</strong> تنقل القناة الإربية <strong>الرباط المدوّر للرحم</strong> (ينتهي في الشَّفر الكبير) إضافةً إلى <strong>العصب الحرقفي الإربي</strong> والفرع التناسلي للتناسلي الفخذي. وبقاء النتوء المهبلي في الأنثى يُسمّى <strong>قناة Nuck</strong> → <strong>قيلة مائية لقناة Nuck</strong> أو فتق إربي غير مباشر.' },
              { en: '<strong>Cremasteric reflex arc:</strong> the cremaster is a slip of the internal oblique but its <em>motor (efferent)</em> supply is the <strong>genital branch of the genitofemoral nerve (L1–L2)</strong>, while the <em>sensory (afferent)</em> limb from the upper-medial thigh travels in the <strong>ilioinguinal / femoral branch of the genitofemoral</strong> — a favorite “afferent vs efferent” question; the reflex is lost in testicular torsion and after genitofemoral injury.', ar: '<strong>قوس المنعكس المُعلِّق:</strong> المُعلِّقة شريحة من المائلة الباطنة لكن إمدادها <em>الحركي (الصادر)</em> هو <strong>الفرع التناسلي للعصب التناسلي الفخذي (L1–L2)</strong>، بينما الذراع <em>الحسّية (الواردة)</em> من باطن الفخذ العلوي تسير في <strong>الحرقفي الإربي / الفرع الفخذي للتناسلي الفخذي</strong> — وهو سؤال مفضّل عن «الوارد مقابل الصادر»؛ ويُفقَد المنعكس في انفتال الخصية وبعد أذية التناسلي الفخذي.' }
            ]}
          ]
        },
        {
          type: 'card', hy: '★ مثلث Hesselbach',
          title: { en: 'Hesselbach (inguinal) triangle', ar: 'مثلث Hesselbach (الإربي)' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: 'Boundaries: <strong>medial</strong> = lateral border of rectus abdominis · <strong>lateral (supero-lateral)</strong> = inferior epigastric vessels · <strong>inferior</strong> = inguinal ligament.', ar: 'الحدود: <strong>إنسياً</strong> = الحافة الوحشية للمستقيمة البطنية · <strong>وحشياً (علوي وحشي)</strong> = الأوعية الشُّرسوفية السفلية · <strong>سفلياً</strong> = الرباط الإربي.' },
              { en: 'A <strong>direct</strong> inguinal hernia pushes through the weak floor <em>within</em> this triangle — therefore <strong>MEDIAL to the inferior epigastric vessels</strong>. An <strong>indirect</strong> hernia enters at the deep ring <strong>LATERAL to the vessels</strong> (outside the triangle).', ar: 'الفتق الإربي <strong>المباشر</strong> يندفع عبر الأرضية الضعيفة <em>داخل</em> هذا المثلث — فهو <strong>إنسي الأوعية الشُّرسوفية السفلية</strong>. والفتق <strong>غير المباشر</strong> يدخل عند الحلقة العميقة <strong>وحشي الأوعية</strong> (خارج المثلث).' }
            ]}
          ]
        },
        {
          type: 'table', hy: '★★ مباشر مقابل غير مباشر مقابل فخذي',
          caption: { en: 'Groin hernia comparison', ar: 'مقارنة فتوق الأُربية' },
          headers: [ { en: 'Feature', ar: 'الصفة' }, { en: 'Indirect', ar: 'غير مباشر' }, { en: 'Direct', ar: 'مباشر' }, { en: 'Femoral', ar: 'فخذي' } ],
          rows: [
            [ { en: 'Vs inf. epigastric vessels', ar: 'مقابل الأوعية الشُّرسوفية' }, { en: 'LATERAL (deep ring)', ar: 'وحشي (الحلقة العميقة)' }, { en: 'MEDIAL (floor)', ar: 'إنسي (الأرضية)' }, { en: 'Below inguinal lig.', ar: 'تحت الرباط الإربي' } ],
            [ { en: 'Course', ar: 'المسار' }, { en: 'Through canal, into cord/scrotum', ar: 'عبر القناة، إلى الحبل/الصفن' }, { en: 'Through floor, rarely to scrotum', ar: 'عبر الأرضية، نادراً للصفن' }, { en: 'Through femoral canal, medial to femoral vein', ar: 'عبر القناة الفخذية، إنسي الوريد الفخذي' } ],
            [ { en: 'Cause', ar: 'السبب' }, { en: 'Congenital (patent processus)', ar: 'خلقي (بقاء النتوء)' }, { en: 'Acquired (wall weakness)', ar: 'مكتسب (ضعف الجدار)' }, { en: 'Acquired; narrow rigid ring', ar: 'مكتسب؛ حلقة ضيّقة قاسية' } ],
            [ { en: 'Typical patient', ar: 'المريض النمطي' }, { en: 'All ages; most common overall', ar: 'كل الأعمار؛ الأشيع إجمالاً' }, { en: 'Older men', ar: 'الرجال الأكبر' }, { en: 'Women; highest strangulation', ar: 'النساء؛ أعلى اختناق' } ]
          ]
        },
        {
          type: 'info-box', variant: 'danger', hy: '★ الفتق الفخذي والعلامات',
          html: {
            en: '<strong>Femoral hernia</strong> passes through the <strong>femoral canal</strong> (the medial compartment of the femoral sheath, normally containing fat & Cloquet node), <strong>below the inguinal ligament and medial to the femoral vein</strong>. Boundaries of the femoral ring: <em>anterior</em> = inguinal ligament; <em>posterior</em> = pectineal (Cooper) ligament; <em>medial</em> = lacunar (Gimbernat) ligament; <em>lateral</em> = femoral vein. Because the ring is narrow and rigid, femoral hernias have the <strong>highest risk of incarceration/strangulation</strong> and are commoner in <strong>women</strong>. <strong>Landmark rule:</strong> a hernia <em>above & medial</em> to the pubic tubercle = inguinal; <em>below & lateral</em> = femoral.',
            ar: '<strong>الفتق الفخذي</strong> يمرّ عبر <strong>القناة الفخذية</strong> (الحجيرة الإنسية لغمد الفخذ، تحوي عادةً شحماً وعقدة Cloquet)، <strong>تحت الرباط الإربي وإنسي الوريد الفخذي</strong>. وحدود الحلقة الفخذية: <em>أمامياً</em> = الرباط الإربي؛ <em>خلفياً</em> = الرباط العانوي (Cooper)؛ <em>إنسياً</em> = الرباط الجوبي (Gimbernat)؛ <em>وحشياً</em> = الوريد الفخذي. ولأن الحلقة ضيّقة وقاسية، فللفتق الفخذي <strong>أعلى خطر انحباس/اختناق</strong> وهو أشيع لدى <strong>النساء</strong>. <strong>قاعدة العلامة:</strong> فتق <em>فوق وإنسي</em> الحديبة العانية = إربي؛ و<em>تحت ووحشي</em> = فخذي.'
          }
        },
        {
          type: 'info-box',
          html: {
            en: '<strong>Preperitoneal spaces (laparoscopic hernia repair):</strong> the <strong>space of Retzius</strong> (retropubic, between bladder and pubic symphysis) and the <strong>space of Bogros</strong> (lateral preperitoneal) are developed in TEP/TAPP repairs. The <strong>“triangle of doom”</strong> (between the vas deferens medially and gonadal vessels laterally) contains the external iliac vessels; the <strong>“triangle of pain”</strong> (lateral to the gonadal vessels) contains the genitofemoral and lateral femoral cutaneous nerves — <strong>no tacks/staples in either triangle</strong>. The <strong>myopectineal orifice of Fruchaud</strong> is the single weak area through which all three groin hernias (indirect, direct, femoral) emerge — the rationale for mesh covering the whole orifice.',
            ar: '<strong>المسافات قبل الصفاقية (إصلاح الفتق بالتنظير):</strong> <strong>مسافة Retzius</strong> (خلف العانة، بين المثانة وارتفاق العانة) و<strong>مسافة Bogros</strong> (قبل صفاقية وحشية) تُفتَحان في إصلاحات TEP/TAPP. و<strong>«مثلث الهلاك»</strong> (بين الأسهر إنسياً والأوعية المنسلية وحشياً) يحوي الأوعية الحرقفية الظاهرة؛ و<strong>«مثلث الألم»</strong> (وحشي الأوعية المنسلية) يحوي العصبين التناسلي الفخذي والجلدي الفخذي الوحشي — <strong>ممنوع التثبيت/الدبابيس في أيّ منهما</strong>. و<strong>فُتحة Fruchaud العضلية العانية</strong> هي المنطقة الضعيفة الوحيدة التي تخرج منها فتوق الأُربية الثلاثة (غير مباشر، مباشر، فخذي) — وهي مبرّر تغطية الشبكة لكامل الفُتحة.'
          }
        }
      ]
    },

    /* ===================== 8) الكبد والصفراء ===================== */
    {
      id: 'hpb',
      title: { en: 'Hepatobiliary Anatomy', ar: 'تشريح الكبد والطرق الصفراوية' },
      intro: {
        en: 'Calot triangle, the Couinaud segments, the portal triad, and the common arterial variants are essential for safe cholecystectomy, liver resection, and pancreaticoduodenectomy.',
        ar: 'مثلث Calot وأجزاء Couinaud والثالوث البابي والتنوّعات الشريانية الشائعة أساسية لاستئصال المرارة الآمن واستئصال الكبد واستئصال البنكرياس والعفج.'
      },
      blocks: [
        {
          type: 'card', hy: '★★ مثلث Calot',
          title: { en: 'Calot (cystohepatic) triangle', ar: 'مثلث Calot (المراري الكبدي)' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: 'Boundaries (hepatobiliary/Calot triangle): <strong>cystic duct</strong> (inferiorly) · <strong>common hepatic duct</strong> (medially) · <strong>inferior edge of the liver / cystic plate</strong> (superiorly). Contents: the <strong>cystic artery</strong> (most often a branch of the right hepatic artery), the cystic lymph node (of Lund/Calot), and sometimes an aberrant right hepatic artery or duct.', ar: 'الحدود (المثلث الكبدي الصفراوي/Calot): <strong>القناة المرارية</strong> (سفلياً) · <strong>القناة الكبدية المشتركة</strong> (إنسياً) · <strong>الحافة السفلية للكبد / الصفيحة المرارية</strong> (علوياً). المحتوى: <strong>الشريان المراري</strong> (غالباً فرع من الكبدي الأيمن)، العقدة اللمفية المرارية (Lund/Calot)، وأحياناً شريان أو قناة كبدية يمنى شاذة.' },
              { en: '<strong>Critical view of safety (CVS):</strong> clear the hepatocystic triangle of fat/fibrous tissue, expose the lower third of the gallbladder off the cystic plate, and confirm <strong>only two structures (cystic duct + cystic artery) enter the gallbladder</strong> before clipping — the key maneuver to avoid common-bile-duct injury.', ar: '<strong>المنظر الحَرِج للأمان (CVS):</strong> نظّف المثلث الكبدي المراري من الشحم/النسيج الليفي، أبرِز الثلث السفلي للمرارة عن الصفيحة المرارية، وتأكّد أن <strong>بنيتين فقط (القناة المرارية + الشريان المراري) تدخلان المرارة</strong> قبل التكليب — المناورة المفتاحية لتجنّب أذية القناة الصفراوية المشتركة.' }
            ]}
          ]
        },
        {
          type: 'info-box', variant: 'success', hy: '★ الثالوث البابي ومناورة Pringle',
          html: {
            en: '<strong>Portal triad</strong> (within the free edge of the hepatoduodenal ligament, the anterior border of the epiploic foramen of Winslow): <strong>portal vein (posterior)</strong>, <strong>proper hepatic artery (anterior-medial / to the left)</strong>, and <strong>common bile duct (anterior-lateral / to the right)</strong> — mnemonic “duct to the right, artery to the left, vein behind.” The <strong>Pringle maneuver</strong> clamps the hepatoduodenal ligament to occlude hepatic inflow (portal vein + hepatic artery) and control bleeding; persistent bleeding despite a Pringle suggests <strong>hepatic vein/IVC (retrohepatic)</strong> bleeding, not inflow. The normal liver tolerates a fair span of <strong>warm ischemia</strong> (continuous clamping up to roughly an hour, longer if done intermittently), but two anatomic caveats matter: within the clamp the <strong>hepatic artery lies anterior-medial</strong> to the portal vein, and a <strong>replaced/accessory left hepatic artery running in the lesser (gastrohepatic) omentum can sit outside the clamp</strong> and keep an unexpected lobe bleeding.',
            ar: '<strong>الثالوث البابي</strong> (في الحافة الحرّة للرباط الكبدي العفجي، الحدّ الأمامي لثقبة الثَّرب (Winslow)): <strong>الوريد البابي (خلفي)</strong>، <strong>الشريان الكبدي الأصيل (أمامي إنسي / لليسار)</strong>، و<strong>القناة الصفراوية المشتركة (أمامي وحشي / لليمين)</strong> — قاعدة «القناة لليمين، الشريان لليسار، الوريد خلفاً». و<strong>مناورة Pringle</strong> تكلّب الرباط الكبدي العفجي لإغلاق الوارد الكبدي (الوريد البابي + الشريان الكبدي) والسيطرة على النزف؛ واستمرار النزف رغمها يوحي بنزف <strong>الوريد الكبدي/الأجوف السفلي (خلف الكبد)</strong> لا الوارد. والكبد الطبيعي يتحمّل مدّة معقولة من <strong>الإقفار الدافئ</strong> (تكليب متواصل حتى نحو ساعة، وأطول إن كان متقطّعاً)، لكن تحذيرين تشريحيين مهمّان: داخل المِكلاب يقع <strong>الشريان الكبدي أمامياً إنسياً</strong> للوريد البابي، وقد يجلس <strong>شريان كبدي أيسر بديل/إضافي يسير في الثَّرب الصغير (المعدي الكبدي) خارج المِكلاب</strong> فيُبقي فصّاً غير متوقَّع نازفاً.'
          }
        },
        {
          type: 'card', hy: '★★ أجزاء Couinaud',
          title: { en: 'Couinaud segments', ar: 'أجزاء Couinaud' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: 'The liver is divided into <strong>8 functionally independent segments</strong>, each with its own portal pedicle (portal vein + hepatic artery + bile duct branch) and hepatic-vein drainage — the basis of anatomic resection. The <strong>three hepatic veins</strong> define vertical planes; the <strong>portal vein</strong> bifurcation defines the transverse plane.', ar: 'يُقسَم الكبد إلى <strong>8 أجزاء مستقلّة وظيفياً</strong>، لكلٍّ سُويقته البابية (وريد بابي + شريان كبدي + فرع قناة صفراوية) وتصريفه الوريدي الكبدي — أساس الاستئصال التشريحي. و<strong>الأوردة الكبدية الثلاثة</strong> تحدّد المستويات الشاقولية؛ وتفرّع <strong>الوريد البابي</strong> يحدّد المستوى المعترض.' },
              { en: '<strong>Cantlie line</strong> (gallbladder fossa → IVC, along the middle hepatic vein) separates the functional <strong>right and left lobes</strong> (NOT the falciform ligament, which is a surface landmark). <strong>Segment I = caudate lobe</strong> (drains directly to the IVC, often spared in Budd-Chiari). Numbering is clockwise on the frontal view: II–III–IV (left), then V–VI–VII–VIII (right).', ar: '<strong>خط Cantlie</strong> (حفرة المرارة → الأجوف السفلي، على طول الوريد الكبدي الأوسط) يفصل <strong>الفصّين الأيمن والأيسر</strong> الوظيفيين (لا الرباط المنجلي، فهو معلَم سطحي). و<strong>الجزء I = الفصّ المُذنّب</strong> (يصرّف مباشرةً إلى الأجوف السفلي، وغالباً يُجنَّب في Budd-Chiari). والترقيم باتجاه الساعة على المنظر الأمامي: II–III–IV (يسار)، ثم V–VI–VII–VIII (يمين).' },
              { en: '<strong>Sectional nomenclature (formal hepatectomy):</strong> the right liver splits into a <strong>right anterior section (segments V + VIII)</strong> and a <strong>right posterior section (VI + VII)</strong>; the left liver into a <strong>left medial section (IV)</strong> and a <strong>left lateral section (II + III)</strong>. For resection planning, <strong>segment IV is further subdivided into IVa (superior) and IVb (inferior)</strong>.', ar: '<strong>التسمية القطاعية (استئصال الكبد المُمنهَج):</strong> ينقسم الكبد الأيمن إلى <strong>قطاع أمامي أيمن (الجزآن V + VIII)</strong> و<strong>قطاع خلفي أيمن (VI + VII)</strong>؛ والكبد الأيسر إلى <strong>قطاع إنسي أيسر (IV)</strong> و<strong>قطاع وحشي أيسر (II + III)</strong>. ولأغراض تخطيط الاستئصال، <strong>يُقسَّم الجزء IV كذلك إلى IVa (علوي) وIVb (سفلي)</strong>.' },
              { en: '<strong>“Veins between, pedicles within”:</strong> the three hepatic veins lie <em>in</em> the <strong>portal scissurae</strong> (the planes <em>between</em> the sectors), while the <strong>portal pedicles run within the segments</strong>. This is the geometric principle behind anatomic segmentectomy — you cut along the scissura (vein) to enter the plane and ligate the pedicle feeding the segment to be removed.', ar: '<strong>«الأوردة بين القطاعات والسُّويقات داخلها»:</strong> تقع الأوردة الكبدية الثلاثة <em>في</em> <strong>الشقوق البابية (portal scissurae)</strong> (المستويات <em>بين</em> القطاعات)، بينما <strong>تسير السُّويقات البابية داخل الأجزاء</strong>. وهذا هو المبدأ الهندسي وراء استئصال الجزء التشريحي — إذ تُشَقّ على طول الشق (الوريد) لدخول المستوى وتُربَط السُّويقة المغذّية للجزء المراد استئصاله.' }
            ]}
          ]
        },
        {
          type: 'info-box', variant: 'warning', hy: '★ التنوّعات الشريانية',
          html: {
            en: '<strong>Hepatic arterial variants to know:</strong> a <strong>replaced/accessory RIGHT hepatic artery</strong> arises from the <strong>SMA</strong> and runs <strong>postero-lateral to the common bile duct</strong> (palpable behind the portal structures — at risk during pancreaticoduodenoctomy and hilar dissection). A <strong>replaced/accessory LEFT hepatic artery</strong> arises from the <strong>left gastric artery</strong> and runs in the <strong>gastrohepatic (lesser) omentum</strong> (encountered in gastrectomy / left-sided mobilization). “Replaced” = sole supply; “accessory” = additional to a normal artery. Standard pattern (common hepatic from celiac) occurs in only ~55–60%.',
            ar: '<strong>تنوّعات الشريان الكبدي الواجب معرفتها:</strong> <strong>شريان كبدي أيمن بديل/إضافي</strong> ينشأ من <strong>SMA</strong> ويسير <strong>خلفي وحشي للقناة الصفراوية المشتركة (postero-lateral to the CBD)</strong> (يُجَسّ خلف البنى البابية — معرّض للأذية في استئصال البنكرياس والعفج وتسليخ النَّقير الكبدي (hilar dissection)). و<strong>شريان كبدي أيسر بديل/إضافي</strong> ينشأ من <strong>الشريان المعدي الأيسر</strong> ويسير في <strong>الثَّرب المعدي الكبدي (الصغير)</strong> (يُصادَف في استئصال المعدة / التحرير الأيسر). و«البديل» = التروية الوحيدة؛ و«الإضافي» = زيادة على شريان طبيعي. والنمط القياسي (الكبدي المشترك من البطني) في ~55–60% فقط.'
          }
        },
        {
          type: 'card', hy: '★ الشجرة الصفراوية',
          title: { en: 'Biliary tree & cholecystectomy pitfalls', ar: 'الشجرة الصفراوية ومزالق استئصال المرارة' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: 'Right + left hepatic ducts → <strong>common hepatic duct</strong>; joined by the <strong>cystic duct</strong> → <strong>common bile duct (CBD)</strong>, which runs in the hepatoduodenal ligament, behind the 1st part of duodenum and through the pancreatic head, to join the pancreatic duct at the <strong>ampulla of Vater (sphincter of Oddi)</strong> → major duodenal papilla.', ar: 'القناتان الكبديتان اليمنى واليسرى → <strong>القناة الكبدية المشتركة</strong>؛ تنضمّ إليها <strong>القناة المرارية</strong> → <strong>القناة الصفراوية المشتركة (CBD)</strong>، تسير في الرباط الكبدي العفجي، خلف العفج الأول وعبر رأس البنكرياس، لتلتقي القناة البنكرياسية عند <strong>مَأبِض Vater (مَعصِرة Oddi)</strong> → الحُليمة العفجية الكبرى.' },
              { en: '<strong>Ampulla / common-channel anatomy:</strong> the <strong>major papilla sits in the 2nd part of the duodenum</strong>, with the <strong>minor papilla about 2 cm proximal (and slightly anterior)</strong>. How the CBD and pancreatic duct meet varies: they may share a true <strong>common channel</strong> before the sphincter, or open by <strong>separate orifices</strong>. A long common channel matters clinically — it lets a stone impacted at the ampulla obstruct <em>both</em> ducts and reflux bile into the pancreatic duct, the classic mechanism of <strong>gallstone pancreatitis</strong>.', ar: '<strong>تشريح المَأبِض/القناة المشتركة:</strong> تقع <strong>الحُليمة الكبرى في الجزء الثاني من العفج</strong>، و<strong>الحُليمة الصغرى أعلى منها بنحو 2 سم (وأمامها قليلاً)</strong>. وطريقة التقاء CBD بالقناة البنكرياسية متباينة: قد تشتركان في <strong>قناة مشتركة (common channel)</strong> حقيقية قبل المَعصِرة، أو تفتحان بـ<strong>فُتحتين منفصلتين</strong>. والقناة المشتركة الطويلة مهمّة سريرياً — إذ تتيح لحصاة منحشرة في المَأبِض أن تسدّ <em>كلتا</em> القناتين وتُرجِع الصفراء إلى القناة البنكرياسية، وهي الآلية الكلاسيكية لـ<strong>التهاب البنكرياس بالحصاة الصفراوية</strong>.' },
              { en: '<strong>Cholecystectomy injury risk:</strong> the cystic artery and a tortuous right hepatic artery (“caterpillar/Moynihan hump”) can mimic each other; the most common bile-duct injury is misidentifying the CBD as the cystic duct (classic laparoscopic injury). The valves of Heister (cystic duct), the infundibulum (Hartmann pouch — where stones impact, causing <strong>Mirizzi syndrome</strong>), and an aberrant right posterior sectoral duct are common traps.', ar: '<strong>خطر الأذية في استئصال المرارة:</strong> الشريان المراري والشريان الكبدي الأيمن المتعرّج («سنام Moynihan») قد يحاكي أحدهما الآخر؛ وأشيع أذية صفراوية هي الخلط بين CBD والقناة المرارية (الأذية التنظيرية الكلاسيكية). وصمّامات Heister (القناة المرارية)، القمع (جيب Hartmann — حيث تنحشر الحصيات مسبّبةً <strong>متلازمة Mirizzi</strong>)، وقناة قطاعية خلفية يمنى شاذة، كلها مزالق شائعة.' }
            ]}
          ]
        }
      ]
    },

    /* ===================== 9) خلف الصفاق ===================== */
    {
      id: 'retroperit',
      title: { en: 'Retroperitoneum', ar: 'الفضاء خلف الصفاقي' },
      intro: {
        en: 'Knowing which structures are retroperitoneal — and the three zones of retroperitoneal hematoma — guides trauma exploration, mobilization maneuvers, and the differential of retroperitoneal masses.',
        ar: 'معرفة البنى خلف الصفاقية — ومناطق الورم الدموي خلف الصفاقي الثلاث — توجّه استكشاف الرضوح ومناورات التحرير وتشخيص الكتل خلف الصفاقية.'
      },
      blocks: [
        {
          type: 'info-box', variant: 'success', hy: '★ SAD PUCKER',
          html: {
            en: '<strong>Retroperitoneal structures (mnemonic “SAD PUCKER”):</strong> <strong>S</strong>uprarenal (adrenal) glands · <strong>A</strong>orta & IVC · <strong>D</strong>uodenum (2nd–3rd–4th parts) · <strong>P</strong>ancreas (except tail) · <strong>U</strong>reters · <strong>C</strong>olon (ascending & descending — secondarily retroperitoneal) · <strong>K</strong>idneys · <strong>E</strong>sophagus (abdominal portion) · <strong>R</strong>ectum (mid/lower). “Secondarily retroperitoneal” organs began with a mesentery that later fused to the posterior wall (ascending/descending colon, duodenum, pancreas) — the basis for the <strong>Cattell-Braasch and Kocher maneuvers</strong> that mobilize them along avascular embryonic fusion (Toldt) planes.',
            ar: '<strong>البنى خلف الصفاقية (قاعدة «SAD PUCKER»):</strong> <strong>S</strong> الكظر · <strong>A</strong> الأبهر والأجوف السفلي · <strong>D</strong> العفج (الأجزاء 2–3–4) · <strong>P</strong> البنكرياس (عدا الذيل) · <strong>U</strong> الحالبان · <strong>C</strong> القولون (الصاعد والنازل — خلف صفاقي ثانوي) · <strong>K</strong> الكليتان · <strong>E</strong> المريء (الجزء البطني) · <strong>R</strong> المستقيم (الأوسط/السفلي). والأعضاء «خلف الصفاقية الثانوية» بدأت بمساريق ثم اندمجت بالجدار الخلفي (القولون الصاعد/النازل، العفج، البنكرياس) — أساس <strong>مناورتي Cattell-Braasch وKocher</strong> اللتين تحرّرانها على مستويات الاندماج الجنينية اللاوعائية (Toldt).'
          }
        },
        {
          type: 'table', hy: '★ مناطق الورم الدموي خلف الصفاقي (الرض)',
          caption: { en: 'Retroperitoneal hematoma zones (trauma)', ar: 'مناطق الورم الدموي خلف الصفاقي (الرض)' },
          headers: [ { en: 'Zone', ar: 'المنطقة' }, { en: 'Location', ar: 'الموضع' }, { en: 'Explore?', ar: 'الاستكشاف؟' } ],
          rows: [
            [ { en: 'Zone 1 (central)', ar: 'المنطقة 1 (مركزية)' }, { en: 'Midline: aorta, IVC, proximal renal/SMA vessels, pancreaticoduodenal', ar: 'المنتصف: الأبهر، الأجوف، قريب الأوعية الكلوية/SMA، البنكرياسي العفجي' }, { en: 'ALWAYS explore (blunt or penetrating)', ar: 'يُستكشَف دائماً (كليل أو نافذ)' } ],
            [ { en: 'Zone 2 (lateral/flank)', ar: 'المنطقة 2 (وحشية/الخاصرة)' }, { en: 'Perinephric — kidney & renal vessels', ar: 'حول الكلية — الكلية وأوعيتها' }, { en: 'Explore if penetrating, expanding, or pulsatile; observe most blunt', ar: 'يُستكشَف إن كان نافذاً أو متوسّعاً أو نابضاً؛ ويُراقَب معظم الكليل' } ],
            [ { en: 'Zone 3 (pelvic)', ar: 'المنطقة 3 (حوضية)' }, { en: 'Pelvic vessels (iliacs)', ar: 'أوعية الحوض (الحرقفية)' }, { en: 'Do NOT explore blunt (tamponade; pack/angioembolize); explore penetrating', ar: 'لا يُستكشَف الكليل (دكّ/إصمام)؛ ويُستكشَف النافذ' } ]
          ]
        },
        {
          type: 'card', hy: '★ مسار الحالب والكلية',
          title: { en: 'Ureter & renal relations', ar: 'علاقات الحالب والكلية' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: 'The <strong>ureter</strong> runs on the psoas, crosses the <strong>bifurcation of the common iliac artery at the pelvic brim</strong>, and “<strong>water (ureter) passes under the bridge (vessels)</strong>”: it goes <em>under</em> the gonadal vessels and (in females) <em>under</em> the uterine artery — a classic site of iatrogenic injury in hysterectomy/colectomy. Three constrictions (stone-impaction sites): ureteropelvic junction, pelvic brim (iliac crossing), ureterovesical junction.', ar: 'يسير <strong>الحالب</strong> على العضلة القَطنية، ويعبر <strong>تشعّب الشريان الحرقفي المشترك عند مدخل الحوض</strong>، و«<strong>الماء (الحالب) يمرّ تحت الجسر (الأوعية)</strong>»: يمرّ <em>تحت</em> الأوعية المنسلية و(عند الإناث) <em>تحت</em> الشريان الرحمي — موضع كلاسيكي للأذية المنشأ-طبية في استئصال الرحم/القولون. وثلاثة تضيّقات (مواضع انحشار الحصى): الوصل الحويضي الحالبي، مدخل الحوض (العبور الحرقفي)، الوصل الحالبي المثاني.' },
              { en: '<strong>Right renal vein</strong> is short and drains directly to the IVC; the <strong>left renal vein</strong> is long, crosses <strong>anterior to the aorta and under the SMA</strong> (nutcracker site) and receives the <strong>left gonadal, left adrenal, and lumbar veins</strong> — so the <em>left</em> gonadal vein drains to the renal vein while the <em>right</em> drains straight to the IVC (relevant to varicocele, usually left-sided).', ar: '<strong>الوريد الكلوي الأيمن</strong> قصير ويصبّ مباشرةً في الأجوف؛ و<strong>الكلوي الأيسر</strong> طويل، يعبر <strong>أمام الأبهر وتحت الشريان المساريقي العلوي</strong> (فيُحصَر بينهما — موضع كسّارة البندق) ويستقبل <strong>المنسلي الأيسر والكظري الأيسر والقَطنية</strong> — فالوريد المنسلي <em>الأيسر</em> يصبّ في الكلوي بينما <em>الأيمن</em> يصبّ مباشرةً في الأجوف (مهمّ لدوالي الخصية، غالباً يسارية).' }
            ]}
          ]
        },
        {
          type: 'card', hy: '★★ تروية الكظر (مزلق استئصال الكظر)',
          title: { en: 'Adrenal (suprarenal) blood supply', ar: 'تروية الغدة الكظرية' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: 'Each adrenal has a <strong>rich, three-source arterial supply</strong>: <strong>superior</strong> adrenal arteries from the <strong>inferior phrenic artery</strong>, <strong>middle</strong> adrenal artery directly from the <strong>aorta</strong>, and <strong>inferior</strong> adrenal artery from the <strong>renal artery</strong>.', ar: 'لكل غدة كظرية <strong>تروية شريانية غنية من ثلاثة مصادر</strong>: الشرايين الكظرية <strong>العلوية</strong> من <strong>الشريان الحجابي السفلي</strong>، والكظري <strong>الأوسط</strong> مباشرةً من <strong>الأبهر</strong>، والكظري <strong>السفلي</strong> من <strong>الشريان الكلوي</strong>.' },
              { en: 'In contrast, venous drainage is by a <strong>single short central vein</strong>: the <strong>RIGHT adrenal vein drains straight into the IVC</strong> (very short and posterolateral — the notorious trap of <em>right</em> adrenalectomy, where avulsion causes brisk caval bleeding), while the <strong>LEFT adrenal vein drains into the left renal vein</strong> (usually after joining the inferior phrenic vein).', ar: 'بالمقابل، التصريف الوريدي عبر <strong>وريد مركزي وحيد قصير</strong>: <strong>الوريد الكظري الأيمن يصبّ مباشرةً في الأجوف السفلي</strong> (قصير جداً وخلفي وحشي — المزلق الشهير في استئصال الكظر <em>الأيمن</em>، حيث يسبّب اقتلاعه نزفاً أجوفياً غزيراً)، بينما <strong>الكظري الأيسر يصبّ في الوريد الكلوي الأيسر</strong> (غالباً بعد اتحاده بالوريد الحجابي السفلي).' }
            ]}
          ]
        },
        {
          type: 'info-box', variant: 'danger', hy: '★ السيطرة الوعائية في الرض',
          html: {
            en: '<strong>Linking zones to vascular control:</strong> for a <strong>Zone 2 (perinephric)</strong> hematoma from <em>penetrating</em> trauma, exploration is still selective — a contained, non-expanding kidney injury with a normal pre-operative imaging picture may be observed, but an <strong>expanding or uncontrolled</strong> hematoma is opened. The principle in all zones is to obtain <strong>proximal vascular control before entering the hematoma</strong>. This is achieved with the <strong>medial visceral rotation maneuvers</strong> named in the peritoneum section: a <strong>left medial visceral rotation (Mattox)</strong> sweeps the left colon/spleen/pancreas/kidney medially to expose the <strong>aorta and its branches</strong>, while a <strong>right medial visceral rotation (Cattell-Braasch ± Kocher)</strong> exposes the <strong>IVC, right iliac, and retropancreatic structures</strong>.', ar: '<strong>ربط المناطق بالسيطرة الوعائية:</strong> في ورم دموي بـ<strong>المنطقة 2 (حول الكلية)</strong> من رضّ <em>نافذ</em>، يبقى الاستكشاف انتقائياً — فإصابة كلوية محتواة غير متوسّعة بصورة شعاعية طبيعية قبل العمل قد تُراقَب، أما الورم <strong>المتوسّع أو غير المُسيطَر عليه</strong> فيُفتَح. والمبدأ في كل المناطق هو تحقيق <strong>سيطرة وعائية قريبة قبل دخول الورم الدموي</strong>. ويتحقّق ذلك بـ<strong>مناورات تدوير الأحشاء الإنسي</strong> المذكورة في قسم الصفاق: <strong>تدوير أحشاء إنسي أيسر (Mattox)</strong> يكنس القولون الأيسر/الطحال/البنكرياس/الكلية إنسياً لكشف <strong>الأبهر وفروعه</strong>، بينما <strong>تدوير أحشاء إنسي أيمن (Cattell-Braasch ± Kocher)</strong> يكشف <strong>الأجوف السفلي والحرقفي الأيمن والبنى خلف البنكرياس</strong>.'
          }
        }
      ]
    },

    /* ===================== 10) المسافات الصفاقية ===================== */
    {
      id: 'peritoneum',
      title: { en: 'Peritoneal Spaces & Ligaments', ar: 'المسافات الصفاقية وأربطتها' },
      intro: {
        en: 'Peritoneal reflections form ligaments and recesses that channel infected/free fluid to predictable abscess sites and carry named vessels — essential for drainage, the Pringle/Winslow maneuver, and reading CT.',
        ar: 'انعكاسات الصفاق تُشكّل أربطة وأصقاعاً توجّه السوائل المُنتِنة/الحرّة إلى مواضع خرّاج متوقّعة وتحمل أوعية مُسمّاة — أساسٌ للتصريف ومناورة Pringle/Winslow وقراءة الطبقي المحوري.'
      },
      blocks: [
        {
          type: 'table', hy: '★ الأربطة الصفاقية ومحتواها',
          caption: { en: 'Peritoneal ligaments & their contents', ar: 'الأربطة الصفاقية ومحتواها' },
          headers: [ { en: 'Ligament', ar: 'الرباط' }, { en: 'Connects', ar: 'يصل' }, { en: 'Contains', ar: 'يحوي' } ],
          rows: [
            [ { en: 'Hepatoduodenal', ar: 'الكبدي العفجي' }, { en: 'Liver ↔ duodenum (free edge of lesser omentum)', ar: 'الكبد ↔ العفج (الحافة الحرّة للثَّرب الصغير)' }, { en: 'Portal triad; clamped in Pringle; anterior border of foramen of Winslow', ar: 'الثالوث البابي؛ يُكلَّب في Pringle؛ الحدّ الأمامي لثقبة Winslow' } ],
            [ { en: 'Hepatogastric', ar: 'الكبدي المعدي' }, { en: 'Liver ↔ lesser curvature of stomach', ar: 'الكبد ↔ الانحناء الصغير للمعدة' }, { en: 'Left gastric artery, replaced left hepatic artery (if present)', ar: 'الشريان المعدي الأيسر، الكبدي الأيسر البديل (إن وُجد)' } ],
            [ { en: 'Gastrosplenic', ar: 'المعدي الطحالي' }, { en: 'Stomach ↔ spleen', ar: 'المعدة ↔ الطحال' }, { en: 'Short gastric & left gastroepiploic vessels', ar: 'الأوعية المعدية القصيرة والمعدية الثربية اليسرى' } ],
            [ { en: 'Splenorenal (lienorenal)', ar: 'الطحالي الكلوي' }, { en: 'Spleen ↔ left kidney', ar: 'الطحال ↔ الكلية اليسرى' }, { en: 'Splenic artery/vein & tail of pancreas', ar: 'الشريان/الوريد الطحالي وذيل البنكرياس' } ],
            [ { en: 'Gastrocolic', ar: 'المعدي القولوني' }, { en: 'Stomach ↔ transverse colon (part of greater omentum)', ar: 'المعدة ↔ القولون المستعرض (جزء من الثَّرب الكبير)' }, { en: 'Right & left gastroepiploic vessels (entry to lesser sac)', ar: 'الأوعية المعدية الثربية اليمنى واليسرى (مدخل الكيس الصغير)' } ]
          ]
        },
        {
          type: 'info-box', variant: 'warning', hy: '★ ثقبة Winslow والكيس الصغير',
          html: {
            en: '<strong>Omental (epiploic) foramen of Winslow</strong> connects the greater sac to the <strong>lesser sac (omental bursa)</strong>. Its boundaries: <em>anterior</em> = hepatoduodenal ligament (portal triad); <em>posterior</em> = IVC; <em>superior</em> = caudate lobe of liver; <em>inferior</em> = 1st part of duodenum. A finger in the foramen lets you compress the portal triad anteriorly (the Pringle maneuver). Fluid/blood can collect in the lesser sac (e.g., posterior gastric ulcer, pancreatitis).',
            ar: '<strong>ثقبة الثَّرب (Winslow)</strong> تصل الكيس الكبير بـ<strong>الكيس الصغير (الجِراب الثربي)</strong>. حدودها: <em>أمامياً</em> = الرباط الكبدي العفجي (الثالوث البابي)؛ <em>خلفياً</em> = الأجوف السفلي؛ <em>علوياً</em> = الفصّ المُذنّب للكبد؛ <em>سفلياً</em> = العفج الأول. ووضع إصبع في الثقبة يتيح ضغط الثالوث البابي أمامياً (مناورة Pringle). وقد تتجمّع السوائل/الدم في الكيس الصغير (مثلاً قرحة معدية خلفية، التهاب بنكرياس).'
          }
        },
        {
          type: 'card', hy: '★ مواضع الخرّاجات والتصريف',
          title: { en: 'Recesses & abscess sites', ar: 'الأصقاع ومواضع الخرّاجات' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: 'In the <strong>supine</strong> patient, the most dependent recesses (where pus collects) are the <strong>hepatorenal recess (Morrison pouch)</strong> and the <strong>subphrenic spaces</strong>; in the pelvis, the <strong>rectovesical pouch</strong> (males) and <strong>rectouterine pouch of Douglas</strong> (females). A perforated appendix or peptic ulcer classically tracks to a <strong>subphrenic or pelvic abscess</strong>; subhepatic collections gravitate to Morrison pouch.', ar: 'في وضع <strong>الاستلقاء</strong>، أكثر الأصقاع انخفاضاً (حيث يتجمّع القيح) هي <strong>الصقع الكبدي الكلوي (جيب Morrison)</strong> و<strong>المسافات تحت الحجابية</strong>؛ وفي الحوض، <strong>جيب المستقيم-المثانة</strong> (الذكور) و<strong>جيب Douglas المستقيمي الرحمي</strong> (الإناث). والزائدة أو القرحة المثقوبة تتّجه كلاسيكياً إلى <strong>خرّاج تحت حجابي أو حوضي</strong>؛ والتجمّعات تحت الكبدية تنحدر إلى جيب Morrison.' },
              { en: 'The <strong>paracolic gutters</strong> are vertical channels lateral to the ascending/descending colon; the <strong>right paracolic gutter</strong> is the main conduit for fluid to travel between the pelvis and the subphrenic/subhepatic spaces. The <strong>transverse mesocolon</strong> divides the abdomen into supracolic and infracolic compartments.', ar: '<strong>المزاريب جانب القولونية</strong> قنوات شاقولية وحشي القولون الصاعد/النازل؛ و<strong>المزراب جانب القولوني الأيمن</strong> هو المعبر الرئيسي لانتقال السوائل بين الحوض والمسافات تحت الحجابية/تحت الكبدية. و<strong>مساريق القولون المستعرض</strong> يقسم البطن إلى حجيرتين فوق وتحت قولونية.' }
            ]}
          ]
        }
      ]
    },

    /* ===================== 11) الأعصاب الجراحية ===================== */
    {
      id: 'nerves',
      title: { en: 'Surgically Important Nerves', ar: 'الأعصاب المهمّة جراحياً' },
      intro: {
        en: 'A small set of nerves is repeatedly tested because injuring them produces a characteristic, recognizable deficit tied to a specific operation. Know the operation, the course, and the deficit.',
        ar: 'مجموعة صغيرة من الأعصاب يتكرّر السؤال عنها لأن إصابتها تُحدِث عجزاً مميّزاً يُعرَف بسهولة ومرتبطاً بعملية بعينها. اعرف العملية والمسار والعجز.'
      },
      blocks: [
        {
          type: 'table', hy: '★★ أعصاب وإصاباتها — احفظها',
          caption: { en: 'Nerve at risk → operation → deficit', ar: 'العصب المعرّض ← العملية ← العجز' },
          headers: [ { en: 'Nerve', ar: 'العصب' }, { en: 'At risk in', ar: 'معرّض في' }, { en: 'Injury deficit', ar: 'عجز الإصابة' } ],
          rows: [
            [ { en: 'Recurrent laryngeal', ar: 'الحنجري الراجع' }, { en: 'Thyroidectomy (near inferior thyroid artery / Berry ligament)', ar: 'استئصال الدرق (قرب الشريان الدرقي السفلي / رباط Berry)' }, { en: 'Hoarse, breathy voice (cord paralysis); BILATERAL → airway obstruction/stridor (may need tracheostomy)', ar: 'صوت أبحّ نَفَسي (شلل حبل)؛ الثنائي → انسداد طريق هوائي/صرير (قد يحتاج خزع رغامى)' } ],
            [ { en: 'Superior laryngeal (external br.)', ar: 'الحنجري العلوي (الفرع الظاهر)' }, { en: 'Thyroidectomy (ligating superior thyroid artery/pole)', ar: 'استئصال الدرق (ربط الشريان/القطب الدرقي العلوي)' }, { en: 'Loss of high-pitch/projection (cricothyroid) — “opera-singer/yodeling” nerve', ar: 'فقد النبرة العالية/الإسقاط (الحلقية الدرقية) — عصب «المطرب/الأوبرا»' } ],
            [ { en: 'Marginal mandibular (CN VII)', ar: 'الفكّي الهامشي (الوجهي VII)' }, { en: 'Submandibular gland excision / neck dissection', ar: 'استئصال الغدة تحت الفك / تجريف العنق' }, { en: 'Drooping ipsilateral lower lip (asymmetric smile)', ar: 'تدلّي الشفة السفلية موافِقة الجهة (ابتسامة غير متناظرة)' } ],
            [ { en: 'Spinal accessory (CN XI)', ar: 'الإضافي الشوكي (XI)' }, { en: 'Posterior triangle lymph-node biopsy', ar: 'خزعة عقدة المثلث الخلفي' }, { en: 'Trapezius palsy → shoulder droop, lateral winged scapula, weak abduction >90°', ar: 'شلل شبه المنحرف → تدلّي الكتف، جنيح وحشي، ضعف التبعيد >90°' } ],
            [ { en: 'Long thoracic (C5–7)', ar: 'الصدري الطويل (C5–7)' }, { en: 'Axillary dissection / mastectomy', ar: 'تجريف الإبط / استئصال الثدي' }, { en: 'Serratus anterior palsy → MEDIAL winged scapula', ar: 'شلل العضلة المنشارية الأمامية → جنيح الكتف الإنسي (medial winged scapula)' } ],
            [ { en: 'Thoracodorsal', ar: 'الصدري الظهري' }, { en: 'Axillary dissection', ar: 'تجريف الإبط' }, { en: 'Latissimus dorsi weakness (arm adduction/internal rotation, climbing)', ar: 'ضعف العريضة الظهرية (تقريب/دوران داخلي، التسلّق)' } ],
            [ { en: 'Intercostobrachial', ar: 'الوربي العضدي' }, { en: 'Axillary dissection', ar: 'تجريف الإبط' }, { en: 'Numbness of the medial upper arm/axilla (often accepted/sacrificed)', ar: 'خدر العضد الإنسي/الإبط (غالباً يُقبَل/يُضحّى به)' } ],
            [ { en: 'Ilioinguinal / iliohypogastric', ar: 'الحرقفي الإربي / الحرقفي الخَبَني' }, { en: 'Open inguinal hernia repair / appendectomy incision', ar: 'إصلاح الفتق الإربي المفتوح / شق استئصال الزائدة' }, { en: 'Numbness groin/base of penis/labia/medial thigh; neuroma → chronic pain', ar: 'خدر الأُربية/قاعدة القضيب/الشفر/الفخذ الإنسي؛ ورم عصبي → ألم مزمن' } ],
            [ { en: 'Genitofemoral (genital br.)', ar: 'التناسلي الفخذي (الفرع التناسلي)' }, { en: 'Laparoscopic hernia / retroperitoneal surgery', ar: 'فتق تنظيري / جراحة خلف صفاقية' }, { en: 'Loss of cremasteric reflex; scrotal/labial numbness ("triangle of pain")', ar: 'فقد المنعكس المعلِّق؛ خدر الصفن/الشفر («مثلث الألم»)' } ],
            [ { en: 'Lateral femoral cutaneous', ar: 'الجلدي الفخذي الوحشي' }, { en: 'Iliac-crest graft / inguinal surgery', ar: 'طعم العرف الحرقفي / جراحة إربية' }, { en: 'Meralgia paresthetica (lateral thigh burning/numbness)', ar: 'ألم مذلي فخذي (حرقة/خدر الفخذ الوحشي)' } ],
            [ { en: 'Sciatic', ar: 'الوركي (sciatic)' }, { en: 'Posterior approach to the hip / acetabular fracture fixation; deep gluteal (mis-placed) injection', ar: 'المدخل الخلفي للورك / تثبيت كسر الحُق؛ حقنة أَلَوية عميقة في غير موضعها' }, { en: 'Weak knee flexion + everything below the knee; sensory loss of the leg/foot (its peroneal division is the more commonly damaged part)', ar: 'ضعف عطف الركبة + كل ما دون الركبة؛ فقد حسّ الساق/القدم (شعبته الشظوية هي الأكثر تضرّراً)' } ],
            [ { en: 'Common (fibular) peroneal', ar: 'الشظوي المشترك (common peroneal/fibular)' }, { en: 'Pressure at the FIBULAR NECK — prolonged lithotomy or lateral positioning, fibular-head compression, tight cast', ar: 'الضغط عند عُنق الشظية — وضعية الشَّقّ (lithotomy) المطوّلة أو الاضطجاع الجانبي، انضغاط رأس الشظية، جبيرة ضاغطة' }, { en: 'FOOT DROP: weak dorsiflexion & eversion (steppage gait) + sensory loss over the dorsum of the foot', ar: 'سقوط القدم (foot drop): ضعف العطف الظهري والقَلْب (مشية الخَطو) + فقد الحسّ على ظهر القدم' } ]
          ]
        },
        {
          type: 'info-box', variant: 'danger', hy: '★★ مسار العصب الحنجري الراجع',
          html: {
            en: '<strong>Recurrent laryngeal nerve (RLN) course:</strong> on the <strong>RIGHT</strong> it loops under the <strong>right subclavian artery</strong>; on the <strong>LEFT</strong> it loops under the <strong>aortic arch (ligamentum arteriosum)</strong> — so the <strong>left RLN has a longer mediastinal course and is more often injured</strong> (e.g., by lung/mediastinal tumors, mitral disease — Ortner syndrome). Near the thyroid it runs in the <strong>tracheoesophageal groove</strong> and is closely related to the <strong>inferior thyroid artery</strong> and the <strong>ligament of Berry</strong> (its most vulnerable point). A <strong>non-recurrent RLN</strong> (rare, almost always right-sided) accompanies an aberrant right subclavian (arteria lusoria) and is a notorious surgical trap. A <strong>LEFT non-recurrent nerve is far rarer still</strong> and requires the mirror-image vascular setup — <strong>situs inversus with a right-sided aortic arch</strong> (with an aberrant left subclavian) — so a left non-recurrent course should never be assumed without that anomaly. The RLN supplies <em>all</em> intrinsic laryngeal muscles except the cricothyroid (superior laryngeal).',
            ar: '<strong>مسار العصب الحنجري الراجع (RLN):</strong> على <strong>اليمين</strong> يلتفّ تحت <strong>الشريان تحت الترقوة الأيمن</strong>؛ وعلى <strong>اليسار</strong> يلتفّ تحت <strong>قوس الأبهر (الرباط الشرياني)</strong> — فمسار الأيسر المنصفي أطول و<strong>أكثر تعرّضاً للإصابة</strong> (مثلاً أورام الرئة/المنصف، داء التاجي — متلازمة Ortner). وقرب الدرق يسير في <strong>الميزابة الرغامية المريئية</strong> ويرتبط وثيقاً بـ<strong>الشريان الدرقي السفلي</strong> و<strong>رباط Berry</strong> (أكثر مواضعه عرضةً). و<strong>RLN غير الراجع</strong> (نادر، أيمن دائماً تقريباً) يرافق تحت ترقوة أيمن شاذ (arteria lusoria) وهو مَزلق جراحي مشهور. أما <strong>العصب غير الراجع الأيسر فأندر بكثير</strong> ويتطلّب الترتيب الوعائي المعكوس — <strong>الوضع المقلوب (situs inversus) مع قوس أبهر أيمن</strong> (وتحت ترقوة أيسر شاذ) — فلا يُفترَض مسار أيسر غير راجع دون وجود هذا الشذوذ. ويُعصّب RLN <em>كل</em> عضلات الحنجرة الباطنة عدا الحلقية الدرقية (الحنجري العلوي).'
          }
        },
        {
          type: 'info-box',
          html: {
            en: '<strong>Winged scapula — two flavors:</strong> <em>medial</em> winging = <strong>long thoracic</strong> nerve (serratus anterior) injury, worse on forward arm push against a wall; <em>lateral</em> winging = <strong>spinal accessory</strong> (trapezius) injury, worse on arm abduction. Two more classics: the <strong>facial nerve</strong> exits the stylomastoid foramen and traverses the parotid (splitting it into superficial/deep lobes) — at risk in parotidectomy; and the <strong>great auricular nerve</strong> (most commonly sacrificed in parotid/face-lift surgery → earlobe numbness).',
            ar: '<strong>جنيح الكتف — نوعان:</strong> <em>إنسي</em> = إصابة العصب <strong>الصدري الطويل</strong> (المنشاري الأمامي)، يسوء عند دفع الذراع أماماً على جدار؛ و<em>وحشي</em> = إصابة <strong>الإضافي الشوكي</strong> (شبه المنحرف)، يسوء عند تبعيد الذراع. وكلاسيكيّان آخران: <strong>العصب الوجهي</strong> يخرج من الثقبة الإبرية الخشّائية ويعبر الغدة النكفية (يقسمها إلى فصّ سطحي/عميق) — معرّض في استئصال النكفة؛ و<strong>العصب الأذني الكبير</strong> (الأكثر تضحيةً في جراحة النكفة/شدّ الوجه → خدر شحمة الأذن).'
          }
        },
        {
          type: 'card', hy: '★ الغمد السباتي ومثلثا العنق',
          title: { en: 'Carotid sheath & neck triangles', ar: 'الغمد السباتي ومثلثا العنق' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: '<strong>Carotid sheath contents:</strong> the <strong>common/internal carotid artery (medial), the internal jugular vein (lateral), and the vagus nerve (between and posterior)</strong>, plus deep cervical lymph nodes and the <strong>ansa cervicalis on its anterior surface</strong>. (The sympathetic chain lies <em>behind</em> the sheath, not within it.)', ar: '<strong>محتوى الغمد السباتي:</strong> <strong>الشريان السباتي المشترك/الباطن (إنسياً)، والوريد الوداجي الباطن (وحشياً)، والعصب المبهم (بينهما وخلفهما)</strong>، إضافةً إلى العقد اللمفية العنقية العميقة و<strong>عروة العنق (ansa cervicalis) على سطحه الأمامي</strong>. (والسلسلة الوديّة تقع <em>خلف</em> الغمد لا داخله.)' },
              { en: '<strong>Triangle landmarks:</strong> the sternocleidomastoid divides the neck into an <strong>anterior triangle</strong> (midline, mandible, anterior SCM border — contains the carotid sheath, thyroid, submandibular gland) and a <strong>posterior triangle</strong> (posterior SCM border, trapezius, clavicle — contains the spinal accessory nerve, brachial plexus trunks, and the EJV). This framework localizes neck masses and guides safe node biopsy.', ar: '<strong>معالم المثلثين:</strong> تقسم القترائية العنق إلى <strong>مثلث أمامي</strong> (الخط الناصف، الفك السفلي، الحافة الأمامية للقترائية — يحوي الغمد السباتي والدرق والغدة تحت الفك) و<strong>مثلث خلفي</strong> (الحافة الخلفية للقترائية، شبه المنحرف، الترقوة — يحوي العصب الإضافي الشوكي وجذوع الضفيرة العضدية والوريد الوداجي الظاهر). وهذا الإطار يوضّع كتل العنق ويوجّه خزعة العقدة بأمان.' }
            ]}
          ]
        },
        {
          type: 'card', hy: '★★ التعصيب الودّي للأحشاء والألم المُحال',
          title: { en: 'Abdominal sympathetic outflow & referred visceral pain', ar: 'الخرج الودّي البطني والألم الحشوي المُحال' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: 'Sympathetic fibers reach the gut through the <strong>thoracic splanchnic nerves</strong>, which pierce the diaphragm and synapse in the prevertebral ganglia: the <strong>greater splanchnic (T5–T9) → celiac ganglion</strong>, the <strong>lesser splanchnic (T10–T11) → superior mesenteric / aorticorenal ganglion</strong>, and the <strong>least splanchnic (T12) → renal/aorticorenal plexus</strong>. Below them, the <strong>lumbar splanchnic nerves</strong> relay through the <strong>inferior mesenteric ganglion and the superior hypogastric plexus</strong> to the hindgut and pelvic viscera. (Parasympathetic supply is the vagus down to the mid-transverse colon, then the pelvic splanchnics S2–S4 for the rest.)', ar: 'تصل الألياف الودّية إلى الأمعاء عبر <strong>الأعصاب الأحشائية الصدرية (splanchnic)</strong> التي تخترق الحجاب وتتشابك في العقد أمام الفقرية: <strong>الأحشائي الكبير (T5–T9) → العقدة البطنية (celiac)</strong>، و<strong>الأحشائي الصغير (T10–T11) → العقدة المساريقية العلوية / الأبهرية الكلوية</strong>، و<strong>الأحشائي الأصغر (T12) → الضفيرة الكلوية/الأبهرية الكلوية</strong>. وتحتها تنتقل <strong>الأعصاب الأحشائية القَطنية (lumbar splanchnic)</strong> عبر <strong>العقدة المساريقية السفلية والضفيرة الخبنية العلوية</strong> إلى المعى الخلفي وأحشاء الحوض. (والإمداد نظير الودّي هو المبهم حتى منتصف القولون المستعرض، ثم الأحشائية الحوضية S2–S4 لما تبقّى.)' },
              { en: '<strong>Celiac plexus (neurolytic) block:</strong> because nociceptive afferents from the foregut travel back along these splanchnic nerves to the celiac plexus, a <strong>celiac plexus block/neurolysis</strong> (percutaneous or EUS-guided) is a standard palliation for <strong>intractable pain of pancreatic cancer</strong> and chronic pancreatitis, interrupting the pain pathway while sparing motor function.', ar: '<strong>حصار الضفيرة البطنية (الحالّ للعصب — neurolytic):</strong> لأن الواردات الألمية من المعى الأمامي تعود على طول هذه الأعصاب الأحشائية إلى الضفيرة البطنية، فإن <strong>حصار/إحلال الضفيرة البطنية</strong> (عبر الجلد أو بتوجيه الإيكو بالتنظير EUS) تسكين قياسي لـ<strong>الألم العسير لسرطان البنكرياس</strong> والتهاب البنكرياس المزمن، إذ يقطع مسار الألم مع الحفاظ على الوظيفة الحركية.' },
              { en: '<strong>Referred visceral pain follows the embryologic gut segment</strong> (each drains to its own spinal levels): <strong>foregut pain → epigastrium</strong>, <strong>midgut pain → periumbilical</strong>, and <strong>hindgut pain → suprapubic/hypogastrium</strong>. This is exactly why early appendicitis is felt <em>periumbilically</em> (midgut visceral afferents) and only later <strong>migrates to McBurney’s point in the right lower quadrant</strong> when the inflamed appendix irritates the somatically innervated parietal peritoneum — the classic migrating-pain story.', ar: '<strong>الألم الحشوي المُحال يتبع القطعة المعوية الجنينية</strong> (كلٌّ يصرّف إلى مستوياته الشوكية): <strong>ألم المعى الأمامي → الشُّرسوف (epigastrium)</strong>، و<strong>ألم المعى المتوسّط → حول السُّرّة</strong>، و<strong>ألم المعى الخلفي → فوق العانة/أسفل البطن</strong>. ولهذا بالضبط يُشعَر بألم التهاب الزائدة الباكر <em>حول السُّرّة</em> (واردات المعى المتوسّط الحشوية) ثم <strong>يهاجر لاحقاً إلى نقطة McBurney في الربع السفلي الأيمن</strong> حين تُهيّج الزائدة الملتهبة الصفاق الجداري المُعصَّب جسدياً — وهي قصّة الألم المهاجر الكلاسيكية.' }
            ]}
          ]
        },
        {
          type: 'card', highlight: true, hy: '★★ مستويات التحرير الحوضية (TME)',
          title: { en: 'Pelvic fascial planes & autonomic nerves (TME)', ar: 'المستويات اللفافية الحوضية والأعصاب الذاتية (TME)' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: 'Total mesorectal excision (TME) follows the <strong>“holy plane”</strong> — the avascular areolar space between the <strong>visceral mesorectal fascia</strong> (enveloping the rectum and its mesentery) and the <strong>parietal presacral (Waldeyer) fascia</strong> posteriorly. Anteriorly the dissection respects <strong>Denonvilliers’ (rectovesical/rectovaginal) fascia</strong>. Staying in this plane gives an intact mesorectal envelope and a clean circumferential margin (the key oncologic determinant in rectal cancer).', ar: 'يتبع الاستئصال المُساريقي المستقيمي الكامل (TME) <strong>«المستوى المقدّس» (holy plane)</strong> — الحيّز الضام اللاوعائي بين <strong>اللفافة المُساريقية المستقيمية الحشوية</strong> (المحيطة بالمستقيم ومساريقه) و<strong>اللفافة الجدارية أمام العجز (Waldeyer)</strong> خلفاً. وأمامياً يحترم التسليخ <strong>لفافة Denonvilliers (المستقيمية المثانية/المهبلية)</strong>. والبقاء في هذا المستوى يعطي غلافاً مُساريقياً سليماً وحافة محيطية نظيفة (المُحدِّد الورمي الأهم في سرطان المستقيم).' },
              { en: '<strong>Pelvic autonomic nerves at risk:</strong> the <strong>superior hypogastric plexus</strong> and the paired <strong>hypogastric nerves (sympathetic)</strong> run over the sacral promontory and along the pelvic sidewalls, joining the <strong>parasympathetic nervi erigentes (pelvic splanchnics, S2–S4)</strong> to form the <strong>inferior hypogastric (pelvic) plexus</strong>. Injury during rectal mobilization causes <strong>ejaculatory/erectile dysfunction and bladder dysfunction</strong> — the reason careful nerve-sparing dissection hugs the mesorectal fascia.', ar: '<strong>الأعصاب الذاتية الحوضية المعرّضة:</strong> تسير <strong>الضفيرة الخبنية العلوية</strong> و<strong>العصبان الخبنيان (وديّان)</strong> فوق النتوء العجزي وعلى جدارَي الحوض، وتنضمّ إلى <strong>الأعصاب الناعظة نظيرة الودّية (الأحشائية الحوضية، S2–S4)</strong> لتشكيل <strong>الضفيرة الخبنية السفلية (الحوضية)</strong>. وإصابتها أثناء تحرير المستقيم تسبّب <strong>اضطراب القذف/الانتصاب واضطراب المثانة</strong> — ولهذا يلتصق التسليخ المُوفِّر للأعصاب باللفافة المُساريقية المستقيمية.' }
            ]}
          ]
        }
      ]
    },

    /* ===================== 12) الصدر · الثدي والإبط ===================== */
    {
      id: 'thorax',
      title: { en: 'Thorax, Mediastinum & Breast/Axilla', ar: 'الصدر والمنصف والثدي/الإبط' },
      intro: {
        en: 'A few thoracic and breast/axillary facts are tested out of proportion to their size: the path of the thoracic duct (chylothorax), and the pectoralis-minor–based axillary nodal levels that drive breast-cancer surgery and staging.',
        ar: 'تُمتَحَن بضع حقائق صدرية وثديية/إبطية بأكثر من حجمها: مسار القناة الصدرية (الانصباب الكَيلوسي)، ومستويات العقد الإبطية المعتمدة على العضلة الصدرية الصغرى التي تحكم جراحة سرطان الثدي وتحديد مرحلته.'
      },
      blocks: [
        {
          type: 'card', highlight: true, hy: '★★ القناة الصدرية',
          title: { en: 'Thoracic duct', ar: 'القناة الصدرية (الصدرِية اللمفية)' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: 'The thoracic duct is the body’s main lymphatic channel. It begins as the <strong>cisterna chyli at about L1–L2</strong> (in front of the upper lumbar vertebrae), enters the thorax through the aortic hiatus, and ascends <strong>to the RIGHT of the midline</strong> in the posterior mediastinum.', ar: 'القناة الصدرية هي القناة اللمفية الرئيسية في الجسم. تبدأ كـ<strong>صِهريج الكَيلوس (cisterna chyli) عند نحو L1–L2</strong> (أمام الفقرات القَطنية العليا)، وتدخل الصدر عبر الفُرجة الأبهرية، وتصعد <strong>يمين الخط الناصف</strong> في المنصف الخلفي.' },
              { en: 'At about the <strong>T4–T5 level it crosses over to the LEFT</strong> and continues upward to empty at the <strong>junction of the left subclavian and left internal jugular veins</strong> (the left venous angle). So the duct drains lymph from the whole body except the right upper quadrant (head/neck, arm, hemithorax), which drains via the right lymphatic duct.', ar: 'وعند نحو <strong>المستوى T4–T5 تعبر إلى اليسار</strong> وتستمرّ صعوداً لتصبّ عند <strong>ملتقى الوريدين تحت الترقوة الأيسر والوداجي الباطن الأيسر</strong> (الزاوية الوريدية اليسرى). فهي تصرّف لمف الجسم كلّه عدا الربع العلوي الأيمن (الرأس/العنق والذراع ونصف الصدر) الذي يصرّفه القناة اللمفية اليمنى.' },
              { en: '<strong>Clinical:</strong> injury to the duct — during esophagectomy, left neck/subclavian surgery, or thoracic trauma — causes a <strong>chylothorax</strong> (milky, triglyceride-rich pleural effusion). Because of the crossover, a <em>low</em> (below T5) injury tends to cause a <em>right</em> chylothorax while a <em>high</em> injury causes a <em>left</em> one.', ar: '<strong>سريرياً:</strong> أذية القناة — أثناء استئصال المريء أو جراحة العنق/تحت الترقوة الأيسر أو رضّ الصدر — تسبّب <strong>انصباباً كَيلوسياً (chylothorax)</strong> (انصباب جنبي حليبي غني بالشحوم الثلاثية). وبسبب التقاطع، تميل الأذية <em>المنخفضة</em> (أسفل T5) لإحداث انصباب كَيلوسي <em>أيمن</em>، بينما الأذية <em>العالية</em> تُحدِث <em>أيسر</em>.' }
            ]}
          ]
        },
        {
          type: 'card', hy: '★★ مستويات العقد الإبطية',
          title: { en: 'Axillary lymph node levels', ar: 'مستويات العقد اللمفية الإبطية' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: 'Axillary nodes are staged by their relation to the <strong>pectoralis minor</strong> muscle: <strong>Level I = lateral/below</strong> pectoralis minor, <strong>Level II = posterior/deep to</strong> it, and <strong>Level III = medial/above</strong> it (the apical/infraclavicular nodes).', ar: 'تُصنَّف العقد الإبطية بحسب علاقتها بعضلة <strong>الصدرية الصغرى</strong>: <strong>المستوى I = وحشي/أسفل</strong> الصدرية الصغرى، و<strong>المستوى II = خلفها/عميق إليها</strong>، و<strong>المستوى III = إنسي/أعلى</strong> منها (العقد القمّية/تحت الترقوة).' },
              { en: 'The <strong>Rotter (interpectoral) nodes</strong> lie <em>between</em> the pectoralis major and minor. A standard axillary dissection for breast cancer clears <strong>Levels I and II</strong> (Level III is taken only with gross involvement). Sentinel-node biopsy has replaced full dissection for a clinically negative axilla.', ar: 'وتقع <strong>عقد Rotter (بين الصدريتين)</strong> <em>بين</em> الصدرية الكبرى والصغرى. والتجريف الإبطي القياسي لسرطان الثدي ينظّف <strong>المستويين I وII</strong> (ولا يُؤخَذ المستوى III إلا مع إصابة جسيمة). وقد حلّت خزعة العقدة الخفيرة (sentinel) محلّ التجريف الكامل في الإبط السليم سريرياً.' }
            ]}
          ]
        },
        {
          type: 'card', highlight: true, hy: '★★ البنية الباطنة للثدي',
          title: { en: 'Breast parenchymal architecture', ar: 'البنية الباطنة للثدي (المتن الغُدّي)' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: 'The breast is an apocrine gland of about <strong>15–20 lobes</strong>, each a system of acini that group into lobules and drain through a branching duct system into a <strong>lactiferous duct</strong>, a dilated <strong>lactiferous sinus</strong>, and finally the nipple. The functional secretory–excretory subunit is the <strong>terminal duct lobular unit (TDLU)</strong> — biologically central because <em>most breast carcinomas (both ductal and lobular) actually originate in the TDLU</em>, not in the large named ducts.', ar: 'الثدي غدّة مُفترِزة (apocrine) من نحو <strong>15–20 فصّاً</strong>، كلٌّ منها منظومة عُنيبات تتجمّع في فُصيصات وتصرّف عبر جهاز قنوات متفرّع إلى <strong>قناة لبنية (lactiferous duct)</strong> ثم <strong>جيب لبني (lactiferous sinus)</strong> متوسّع وأخيراً الحَلَمة. والوحدة الإفرازية–الإخراجية الوظيفية هي <strong>الوحدة الفُصيصية للقناة الانتهائية (TDLU)</strong> — وهي محورية بيولوجياً لأن <em>معظم سرطانات الثدي (القنوية واللُّبَيبية معاً) تنشأ فعلياً في الـTDLU</em> لا في القنوات الكبيرة المُسمّاة.' },
              { en: 'The gland rests on the <strong>retromammary (submammary) space</strong> — a loose areolar plane over the pectoralis fascia that lets the breast glide and is the cleavage plane used in mastectomy. Fibrous <strong>suspensory ligaments of Cooper</strong> run from the deep fascia through the gland to the dermis, anchoring it. When a tumor shortens these ligaments it tethers the overlying skin → <strong>skin dimpling</strong>; dermal lymphatic obstruction adds the orange-rind look (<strong>peau d’orange</strong>). The upper-outer quadrant carries the most glandular tissue and extends as the <strong>axillary tail of Spence</strong> through the foramen of Langer into the axilla — and is the <strong>commonest site of breast cancer</strong>.', ar: 'تستقرّ الغدة على <strong>المسافة خلف الثديية (retromammary space)</strong> — مستوى ضامّ رخو فوق لفافة الصدرية يتيح انزلاق الثدي وهو مستوى الفصل المُستخدَم في استئصال الثدي. وتمتدّ <strong>أربطة Cooper المعلِّقة</strong> الليفية من اللفافة العميقة عبر الغدة إلى الأدمة فتثبّتها. وحين يقصّر الورم هذه الأربطة يشدّ الجلد فوقه → <strong>تنقير الجلد (dimpling)</strong>؛ ويضيف انسداد اللمف الأدمي مظهر قشر البرتقال (<strong>peau d’orange</strong>). والربع العلوي الوحشي يحمل أكثر النسيج الغُدّي ويمتدّ كـ<strong>ذيل Spence الإبطي</strong> عبر ثقبة Langer إلى الإبط — وهو <strong>أشيع موضع لسرطان الثدي</strong>.' },
              { en: '<strong>Arterial supply (three contributors):</strong> the <strong>medial mammary perforators of the internal thoracic (internal mammary) artery</strong> feed the medial half (the dominant supply), the <strong>lateral thoracic artery</strong> and pectoral branches of the <strong>thoracoacromial artery</strong> supply the lateral/upper breast, and lateral mammary branches of the posterior intercostals contribute. Knowing the internal-mammary perforators matters because they are divided when raising a medial flap and are recipient/feeding vessels in reconstruction.', ar: '<strong>التروية الشريانية (ثلاثة مساهمين):</strong> <strong>الثاقبات الثديية الإنسية للشريان الصدري الباطن (الثديي الباطن — internal thoracic/mammary)</strong> تغذّي النصف الإنسي (وهي التروية المسيطرة)، و<strong>الشريان الصدري الوحشي (lateral thoracic)</strong> والفروع الصدرية لـ<strong>الشريان الصدري الأخرمي (thoracoacromial)</strong> تغذّي الثدي الوحشي/العلوي، وتساهم الفروع الثديية الوحشية للوربية الخلفية. ومعرفة ثاقبات الثديي الباطن مهمّة لأنها تُقطَع عند رفع شريحة إنسية وهي أوعية مُستقبِلة/مغذّية في إعادة البناء.' }
            ]}
          ]
        },
        {
          type: 'info-box', variant: 'warning', hy: '★★ تصريف لمف الثدي',
          html: {
            en: '<strong>Lymphatic drainage of the breast (heavily tested):</strong> the great majority — roughly <strong>three-quarters of breast lymph — drains to the AXILLARY nodes</strong>, which is why axillary status is the single most important staging factor and the target of sentinel-node biopsy. The clinically critical minority drains <strong>medially to the INTERNAL MAMMARY (parasternal) nodes</strong> along the internal thoracic vessels — this route is favored by <strong>medial and deep (posterior) tumors</strong>, can be the <em>only</em> involved basin, and is missed by an axilla-only assessment. A smaller share ascends to the <strong>supraclavicular nodes</strong> (now classed as regional, not distant, disease). All quadrants can drain to the axilla, but a medial or deep cancer with a clinically normal axilla should still raise the possibility of internal-mammary spread.',
            ar: '<strong>تصريف لمف الثدي (مُمتَحَن بكثرة):</strong> الغالبية العظمى — نحو <strong>ثلاثة أرباع لمف الثدي تصرّف إلى العقد الإبطية (AXILLARY)</strong>، ولهذا فحالة الإبط هي أهم عامل مفرد لتحديد المرحلة وهدف خزعة العقدة الخفيرة. والأقلّية الحاسمة سريرياً تصرّف <strong>إنسياً إلى العقد الثديية الباطنة (جانب القص — internal mammary/parasternal)</strong> على طول الأوعية الصدرية الباطنة — وهذا المسار تفضّله <strong>الأورام الإنسية والعميقة (الخلفية)</strong>، وقد يكون الحوض المُصاب <em>الوحيد</em>، ويفوته التقييم المقتصر على الإبط. وحصّة أصغر تصعد إلى <strong>العقد فوق الترقوة (supraclavicular)</strong> (تُصنَّف الآن مرضاً ناحياً لا بعيداً). وكل الأرباع قد تصرّف إلى الإبط، لكن سرطاناً إنسياً أو عميقاً مع إبط طبيعي سريرياً يجب أن يُبقي احتمال الانتشار إلى الثديية الباطنة وارداً.'
          }
        }
      ]
    }
  ],

  /* ===== أهم النقاط ===== */
  keypoints: {
    center: { en: 'Surgical Anatomy & Embryology', ar: 'التشريح الجراحي والجنين' },
    branches: [
      { icon: '🧬', title: { en: 'Germ layers', ar: 'الطبقات' }, items: [
        { en: 'Adrenal medulla = neural crest; cortex = mesoderm (one organ, two origins)', ar: 'لُبّ الكظر = عُرف عصبي؛ القشر = متوسّط (عضو واحد، منشآن)' },
        { en: 'Parathyroid/thymus = endoderm (pouches); spleen = mesoderm', ar: 'جارات الدرق/التوتة = باطن (جيوب)؛ الطحال = متوسّط' },
        { en: 'Neurocristopathies: Hirschsprung, pheo/neuroblastoma, MTC', ar: 'اعتلالات العُرف: هيرشسبرونغ، قواتم/أرومي عصبي، سرطانة درق لبية' }
      ]},
      { icon: '🌀', title: { en: 'GI embryo', ar: 'جنين الهضمي' }, items: [
        { en: 'Midgut 270° CCW around SMA; malrotation → bilious vomiting = volvulus → Ladd', ar: 'المتوسّط 270° عكس الساعة حول SMA؛ سوء الدوران → إقياء صفراوي = انفتال → Ladd' },
        { en: 'Omphalocele (sac, anomalies) vs gastroschisis (no sac, right, isolated)', ar: 'قيلة سُرّية (كيس، تشوّهات) مقابل انشقاق (بلا كيس، يمين، معزول)' },
        { en: 'Duodenal atresia = recanalization (Down); jejunoileal = vascular', ar: 'رتق العفج = إعادة تقنية (داون)؛ الصائم اللفائفي = وعائي' }
      ]},
      { icon: '👤', title: { en: 'Head & neck', ar: 'الرأس والعنق' }, items: [
        { en: 'Arches 1,2,3,4,6 (5 regresses); cricothyroid (4)=SLN, rest=RLN (6)', ar: 'الأقواس 1،2،3،4،6 (5 يضمر)؛ الحلقية الدرقية(4)=الحنجري العلوي، الباقي=الراجع(6)' },
        { en: '3rd pouch = inferior parathyroid + thymus; 4th = superior parathyroid + C-cells', ar: 'الجيب 3 = جارة سفلية + توتة؛ 4 = علوية + خلايا C' },
        { en: 'Thyroglossal cyst = midline (Sistrunk); branchial cyst = lateral', ar: 'كيس درقي لساني = متوسّط (Sistrunk)؛ خيشومي = جانبي' }
      ]},
      { icon: '🩸', title: { en: 'Blood & GU', ar: 'التروية والبولي' }, items: [
        { en: 'Celiac (foregut, T12) · SMA (midgut, L1) · IMA (hindgut, L3)', ar: 'بطني (أمامي، T12) · SMA (متوسّط، L1) · IMA (خلفي، L3)' },
        { en: 'Watershed: splenic flexure (Griffith), rectosigmoid (Sudeck); marginal a. of Drummond', ar: 'مفترق: زاوية طحالية (Griffith)، مستقيمي سيني (Sudeck)؛ شريان Drummond' },
        { en: 'Patent processus vaginalis → indirect hernia/hydrocele; urachus=bladder↔umbilicus', ar: 'بقاء النتوء المهبلي → فتق غير مباشر/قيلة؛ الأوراك=مثانة↔سُرّة' }
      ]},
      { icon: '🩹', title: { en: 'Wall & hernias', ar: 'الجدار والفتوق' }, items: [
        { en: 'Indirect = lateral to inf. epigastric (deep ring); direct = medial (Hesselbach)', ar: 'غير مباشر = وحشي الشُّرسوفية (الحلقة العميقة)؛ مباشر = إنسي (Hesselbach)' },
        { en: 'Femoral = below ligament, medial to femoral vein, female, highest strangulation', ar: 'فخذي = تحت الرباط، إنسي الوريد الفخذي، أنثى، أعلى اختناق' },
        { en: 'Fruchaud orifice; triangles of doom (iliac vessels) & pain (nerves)', ar: 'فُتحة Fruchaud؛ مثلثا الهلاك (الأوعية الحرقفية) والألم (الأعصاب)' }
      ]},
      { icon: '🟤', title: { en: 'HPB & nerves', ar: 'الكبد والأعصاب' }, items: [
        { en: 'Calot: cystic duct + CHD + liver edge → cystic artery; CVS prevents BD injury', ar: 'Calot: قناة مرارية + كبدية مشتركة + حافة الكبد → شريان مراري؛ CVS يمنع الأذية' },
        { en: 'Portal triad: vein behind, artery left, duct right; Pringle clamps inflow', ar: 'الثالوث البابي: الوريد خلفاً، الشريان يساراً، القناة يميناً؛ Pringle يكلّب الوارد' },
        { en: 'RLN: hoarseness; LEFT longer (aortic arch); replaced RHA from SMA behind CBD', ar: 'الراجع: بحّة؛ الأيسر أطول (قوس الأبهر)؛ الكبدي الأيمن البديل من SMA خلف CBD' }
      ]}
    ]
  },

  /* ===================== بنك الأسئلة ===================== */
  quizMeta: {
    title: 'بنك أسئلة — التشريح والجنين (موسّع)',
    intro: 'أسئلة عالية العائد على التشريح الجراحي والجنين. اختر الإجابة ليظهر التفسير.'
  },
  quiz: [
    {
      type: 'اختيار من متعدد', category: 'الطبقات الجنينية',
      q: 'لُبّ الغدة الكظرية (adrenal medulla) يشتقّ من:',
      options: ['الأديم المتوسّط', 'العُرف العصبي (neural crest)', 'الأديم الباطن', 'الأديم الظاهر السطحي'],
      correct: 1,
      exp: 'لُبّ الكظر من العُرف العصبي (يفرز الكاتيكولامينات)؛ أما قشر الكظر فمن الأديم المتوسّط. عضو واحد بمنشأين — تمييز كلاسيكي.'
    },
    {
      type: 'اختيار من متعدد', category: 'الطبقات الجنينية',
      q: 'أيٌّ من التالي ينتمي إلى الأديم المتوسّط رغم ترويته المعوية الأمامية؟',
      options: ['التوتة (thymus)', 'جارات الدرق', 'الطحال', 'الكبد'],
      correct: 2,
      exp: 'الطحال = أديم متوسّط (من المساريق المعدي الظهري) رغم ترويته من الجذع البطني (الأمامي). أما التوتة وجارات الدرق والكبد فمن الأديم الباطن.'
    },
    {
      type: 'اختيار من متعدد', category: 'جنين الهضمي',
      q: 'وليد بإقياء صفراوي في اليوم الأول. أخطر تشخيص يجب استبعاده فوراً هو:',
      options: ['ارتجاع معدي مريئي', 'انفتال المعى المتوسّط على خلفية سوء دوران', 'إمساك بسيط', 'رتج ميكل'],
      correct: 1,
      exp: 'الإقياء الصفراوي عند الوليد = سوء دوران مع انفتال (midgut volvulus) حتى يُثبَت العكس — إسعاف جراحي (خطر نخر الأمعاء)؛ يُؤكَّد بدراسة ظليل علوية ويُعالَج بإجراء Ladd.'
    },
    {
      type: 'اختيار من متعدد', category: 'جنين الهضمي',
      q: 'أيٌّ يصف انشقاق البطن (gastroschisis) مقابل القيلة السُّرّية؟',
      options: [
        'متوسّط ومغطّى بكيس وكثير الترافق مع تثلّثات صبغية',
        'يمين السُّرّة وبلا كيس مغطٍّ، وتشوّهات مرافقة قليلة',
        'دائماً مع متلازمة Beckwith-Wiedemann',
        'يحتوي الكبد عادةً'
      ],
      correct: 1,
      exp: 'الانشقاق: يمين السُّرّة، بلا كيس، معزول غالباً (عدا رتق الأمعاء)، والأمعاء ملتهبة. القيلة السُّرّية: متوسّطة، مغطّاة بكيس، وترافقها تشوّهات (قلبية/تثلّثات/Beckwith-Wiedemann).'
    },
    {
      type: 'اختيار من متعدد', category: 'جنين الهضمي',
      q: 'رتج ميكل (Meckel) — أيُّ العبارات صحيحة؟',
      options: [
        'رتج كاذب على الحافة المساريقية',
        'بقاء القناة الأوراكية (urachus)',
        'رتج حقيقي على الحافة المضادّة للمساريق، بقاء القناة المُحّية، نزف غير مؤلم',
        'يُشخَّص دائماً بالتنظير القولوني'
      ],
      correct: 2,
      exp: 'ميكل = بقاء القناة المُحّية (السُّرّية المساريقية)، رتج حقيقي (كل الطبقات) مضادّ للمساريق، قاعدة الـ2، والنسيج المعدي الهاجر يسبّب نزفاً غير مؤلم؛ يُشخَّص بمسح تكنيشيوم (Meckel scan).'
    },
    {
      type: 'اختيار من متعدد', category: 'جنين الهضمي',
      q: '«الفقاعة المزدوجة» (double bubble) مع متلازمة داون تشير إلى رتق العفج، الذي ينجم عن:',
      options: ['حادث وعائي رحمي', 'فشل إعادة التقنية (recanalization)', 'انفتال داخل الرحم', 'إصابة العُرف العصبي'],
      correct: 1,
      exp: 'رتق العفج = فشل إعادة التقنية (داخلي)، ويرتبط بداون والبنكرياس الحلقي. بالمقابل، رتق الصائم اللفائفي حادث وعائي («احتشاء») وهو معزول غالباً.'
    },
    {
      type: 'اختيار من متعدد', category: 'جنين الهضمي',
      q: 'وليد لم يُخرِج العِقي خلال 48 ساعة مع تمدّد بطني وبراز انفجاري عند المسّ. التشخيص والخزعة المؤكِّدة:',
      options: [
        'انغلاف؛ خزعة طبيعية',
        'داء هيرشسبرونغ؛ غياب الخلايا العقدية + جذوع عصبية متضخّمة + ↑أستيل كولين أستراز',
        'رتق شرجي؛ خزعة غير لازمة',
        'قولون عرطل؛ خلايا عقدية وفيرة'
      ],
      correct: 1,
      exp: 'هيرشسبرونغ = توقّف هجرة عقد العُرف العصبي → قطعة بعيدة عديمة العقد لا ترتخي. الخزعة المستقيمية المؤكِّدة: غياب الخلايا العقدية + جذوع عصبية متضخّمة + ↑أستيل كولين أستراز.'
    },
    {
      type: 'اختيار من متعدد', category: 'جنين الأمامي',
      q: 'أشيع نمط لرتق المريء مع الناسور الرغامي المريئي (~85%) هو:',
      options: [
        'رتق مريء معزول بلا ناسور',
        'رتق مريء قريب + ناسور رغامي بعيد (النمط C)',
        'ناسور من النمط H بلا رتق',
        'ناسور قريب فقط'
      ],
      correct: 1,
      exp: 'النمط الأشيع (~85%) = جيب علوي مسدود (رتق قريب) + مريء سفلي متّصل بالرغامى (ناسور بعيد) = نمط Gross C. يتظاهر بتعذّر تمرير الأنبوب الأنفي المعدي وتمدّد معدي، ويرتبط بـVACTERL.'
    },
    {
      type: 'اختيار من متعدد', category: 'جنين الأمامي',
      q: 'الفتق الحجابي الخلقي من نوع Bochdalek:',
      options: [
        'أمامي خلف القص وأكثره أيمن',
        'خلفي وحشي وأكثره أيسر، ويسبّب نقص تنسّج رئوي وفرط ضغط رئوي',
        'يحتاج جراحة إسعافية فورية قبل التثبيت',
        'لا علاقة له بنقص التنسّج الرئوي'
      ],
      correct: 1,
      exp: 'Bochdalek خلفي وحشي (~90%، أكثره أيسر). القاتل الحقيقي = نقص التنسّج الرئوي + فرط الضغط الرئوي. التدبير: التثبيت أولاً (تهوية لطيفة ± ECMO)، والجراحة ليست إسعافاً. وMorgagni أمامي نادر أيمن.'
    },
    {
      type: 'اختيار من متعدد', category: 'جنين الرأس والعنق',
      q: 'العضلة الحلقية الدرقية (cricothyroid) تشتقّ من القوس البلعومي الرابع، فيعصّبها:',
      options: [
        'العصب الحنجري الراجع',
        'الفرع الظاهر للعصب الحنجري العلوي',
        'العصب اللساني البلعومي',
        'العصب الوجهي'
      ],
      correct: 1,
      exp: 'القوس 4 → الفرع الظاهر للحنجري العلوي (يعصّب الحلقية الدرقية). وكل عضلات الحنجرة الباطنة الأخرى من القوس 6 → الحنجري الراجع. والقوس 5 يضمر.'
    },
    {
      type: 'اختيار من متعدد', category: 'جنين الرأس والعنق',
      q: 'جارات الدرق السفلية والتوتة (thymus) تشتقّان من:',
      options: ['الجيب البلعومي الأول', 'الجيب البلعومي الثاني', 'الجيب البلعومي الثالث', 'الجيب البلعومي الرابع'],
      correct: 2,
      exp: 'الجيب الثالث → جارات الدرق السفلية + التوتة (تنزلان معاً، فقد تكون الغدة السفلية هاجرة في المنصف). والجيب الرابع → العلوية + خلايا C (الجسم خلف البلعومي).'
    },
    {
      type: 'اختيار من متعدد', category: 'كيسات العنق',
      q: 'كتلة عنقية متوسّطة تصعد مع البلع وإخراج اللسان. التشخيص الأرجح والعلاج:',
      options: [
        'كيس خيشومي؛ استئصال بسيط',
        'كيس درقي لساني؛ إجراء Sistrunk (مع الجزء المركزي من العظم اللامي)',
        'عقدة لمفية؛ مضاد حيوي',
        'ورم شحمي؛ مراقبة'
      ],
      correct: 1,
      exp: 'الكيس الدرقي اللساني متوسّط ويتحرّك مع البلع/إخراج اللسان (لاتصاله باللامي واللسان). العلاج = إجراء Sistrunk (الكيس + المسار + وسط جسم اللامي) لمنع النكس. والخيشومي جانبي.'
    },
    {
      type: 'اختيار من متعدد', category: 'جنين البولي التناسلي',
      q: 'الكلية الحدوية (horseshoe kidney) تقع منخفضةً لأن صعودها يتوقّف عند:',
      options: [
        'الشريان المساريقي العلوي (SMA)',
        'الشريان المساريقي السفلي (IMA)',
        'الشريان الكلوي',
        'تشعّب الأبهر'
      ],
      correct: 1,
      exp: 'يندمج القطبان السفليان، ويُوقَف الصعود عند جذر الشريان المساريقي السفلي (IMA). تُرافِق متلازمة تيرنر و↑انسداد الوصل الحويضي الحالبي والحصيات وخطر ورم ويلمز.'
    },
    {
      type: 'اختيار من متعدد', category: 'جنين البولي التناسلي',
      q: 'الفتق الإربي غير المباشر والقيلة المائية المتّصلة ينجمان أساساً عن:',
      options: [
        'بقاء القناة الأوراكية (urachus)',
        'بقاء النتوء المهبلي (processus vaginalis)',
        'بقاء القناة المُحّية',
        'ضعف مكتسب في أرضية القناة'
      ],
      correct: 1,
      exp: 'بقاء النتوء المهبلي يتيح نزول الأمعاء (فتق غير مباشر) أو السائل الصفاقي (قيلة متّصلة). ولهذا فالفتق غير المباشر آفة خلقية جوهرياً. والأوراك يصل المثانة بالسُّرّة، والقناة المُحّية تعطي ميكل.'
    },
    {
      type: 'اختيار من متعدد', category: 'التروية الهضمية',
      q: 'القولون المستعرض حتى ثلثيه القريبين يُروى بشريان وينتمي جنينياً إلى:',
      options: ['الأمامي — الجذع البطني', 'المتوسّط — المساريقي العلوي (SMA)', 'الخلفي — المساريقي السفلي (IMA)', 'الخلفي — المستقيمي'],
      correct: 1,
      exp: 'الثلثان القريبان من القولون المستعرض = معى متوسّط → SMA. والثلث البعيد = خلفي → IMA. والحدّ بينهما (الزاوية الطحالية) منطقة مفترق إقفارية (نقطة Griffith).'
    },
    {
      type: 'اختيار من متعدد', category: 'التروية الهضمية',
      q: 'التهاب القولون الإقفاري يصيب كلاسيكياً منطقة المفترق عند:',
      options: ['الأعور', 'الزاوية الطحالية (نقطة Griffith)', 'المستقيم', 'العفج'],
      correct: 1,
      exp: 'الزاوية الطحالية ملتقى SMA↔IMA (نقطة Griffith) = منطقة مفترق فقيرة التروية، فهي الموقع الكلاسيكي للالتهاب القولوني الإقفاري. ويُجنَّب المستقيم لترويته الجهازية المزدوجة.'
    },
    {
      type: 'اختيار من متعدد', category: 'الجهاز البابي',
      q: 'رأس الميدوزا (caput medusae) في فرط الضغط البابي ينتج عن مفاغرة:',
      options: [
        'المعدي الأيسر ↔ الأزيغوس',
        'المستقيمي العلوي ↔ السفلي',
        'الأوردة جانب السُّرّة ↔ الأوردة الشُّرسوفية (الجدارية)',
        'الوريد الطحالي ↔ الكلوي الأيسر'
      ],
      correct: 2,
      exp: 'رأس الميدوزا = مفاغرة الأوردة جانب السُّرّة (عبر وريد سُرّي مُعاد التقنية) مع الأوردة الشُّرسوفية الجهازية. أما المريئية فالمعدي الأيسر↔الأزيغوس، والمستقيمية فالمستقيمي العلوي↔الأوسط/السفلي.'
    },
    {
      type: 'اختيار من متعدد', category: 'الفتوق',
      q: 'فتق إربي يمرّ وحشي الأوعية الشُّرسوفية السفلية عبر الحلقة الإربية العميقة هو:',
      options: ['فتق مباشر', 'فتق غير مباشر', 'فتق فخذي', 'فتق سُرّي'],
      correct: 1,
      exp: 'غير المباشر: وحشي الأوعية الشُّرسوفية، عبر الحلقة العميقة، يتبع الحبل المنوي (قد يصل الصفن)، وأصله خلقي (بقاء النتوء المهبلي). والمباشر: إنسي، عبر مثلث Hesselbach (الأرضية).'
    },
    {
      type: 'اختيار من متعدد', category: 'الفتوق',
      q: 'أي فتق له أعلى خطر اختناق ويشيع أكثر لدى الإناث ويقع تحت الرباط الإربي وإنسي الوريد الفخذي؟',
      options: ['الإربي المباشر', 'الإربي غير المباشر', 'الفخذي', 'الشُّرسوفي'],
      correct: 2,
      exp: 'الفتق الفخذي: عبر القناة الفخذية الضيّقة القاسية، تحت الرباط الإربي وإنسي الوريد الفخذي → أعلى خطر انحباس/اختناق، وأشيع لدى الإناث. علامة: فتق تحت ووحشي الحديبة العانية.'
    },
    {
      type: 'اختيار من متعدد', category: 'الكبد والصفراء',
      q: 'مثلث Calot المهمّ في استئصال المرارة تحدّه:',
      options: [
        'القناة المرارية + القناة الكبدية المشتركة + الحافة السفلية للكبد',
        'الوريد البابي + الشريان الكبدي + القناة الصفراوية',
        'الرباط الإربي + الأوعية الشُّرسوفية + المستقيمة',
        'الأبهر + SMA + الوريد الكلوي'
      ],
      correct: 0,
      exp: 'مثلث Calot: القناة المرارية، القناة الكبدية المشتركة، والحافة السفلية للكبد؛ يحوي الشريان المراري (غالباً من الكبدي الأيمن). وتحقيق «المنظر الحرِج للأمان (CVS)» يمنع أذية الطرق الصفراوية.'
    },
    {
      type: 'اختيار من متعدد', category: 'الكبد والصفراء',
      q: 'الشريان الكبدي الأيمن البديل (replaced right hepatic artery) عادةً:',
      options: [
        'ينشأ من الشريان المعدي الأيسر ويسير في الثَّرب الصغير',
        'ينشأ من SMA ويسير خلف-وحشي القناة الصفراوية المشتركة',
        'غائب دائماً',
        'ينشأ من الشريان الطحالي'
      ],
      correct: 1,
      exp: 'الكبدي الأيمن البديل ينشأ من SMA ويسير خلف-وحشي CBD (معرّض في استئصال البنكرياس والعفج وتسليخ النَّقير الكبدي). أما الأيسر البديل فمن المعدي الأيسر في الثَّرب المعدي الكبدي.'
    },
    {
      type: 'اختيار من متعدد', category: 'الأعصاب',
      q: 'بعد استئصال الدرق يُصاب المريض ببحّة صوت مستمرة. العصب الأرجح إصابته ولماذا الأيسر أكثر تعرّضاً؟',
      options: [
        'الوجهي؛ لأنه يعبر النكفة',
        'الحنجري الراجع؛ لأن مساره الأيسر أطول (يلتفّ تحت قوس الأبهر)',
        'الإضافي الشوكي؛ لأنه في المثلث الخلفي',
        'الصدري الطويل؛ لأنه يعصّب المنشاري'
      ],
      correct: 1,
      exp: 'الحنجري الراجع يعصّب معظم عضلات الحنجرة؛ إصابته أحادية → بحّة، وثنائية → انسداد طريق هوائي. والأيسر يلتفّ تحت قوس الأبهر (الرباط الشرياني) فمساره أطول وأكثر تعرّضاً؛ وهو قرب رباط Berry والشريان الدرقي السفلي.'
    },
    {
      type: 'اختيار من متعدد', category: 'الأعصاب',
      q: 'أثناء تجريف الإبط في استئصال الثدي، إصابة العصب الصدري الطويل تسبّب:',
      options: ['تدلّي الشفة السفلية', 'جنيح الكتف الإنسي (شلل المنشاري الأمامي)', 'بحّة الصوت', 'خدر الأُربية'],
      correct: 1,
      exp: 'العصب الصدري الطويل يعصّب المنشاري الأمامي؛ إصابته → جنيح الكتف الإنسي (medial winged scapula). أما الإضافي الشوكي (شبه المنحرف) فيسبّب جنيحاً وحشياً وتدلّي الكتف.'
    },
    {
      type: 'صح/خطأ', category: 'الأعصاب',
      q: 'العصب الحنجري الراجع يعصّب كل عضلات الحنجرة الباطنة عدا العضلة الحلقية الدرقية (cricothyroid).',
      options: ['صح', 'خطأ'],
      correct: 0,
      exp: 'صح. الحلقية الدرقية (القوس 4) يعصّبها الفرع الظاهر للحنجري العلوي؛ وكل العضلات الباطنة الأخرى (القوس 6) يعصّبها الحنجري الراجع.'
    }
  ]
};
