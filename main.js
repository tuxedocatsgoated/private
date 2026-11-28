'use strict';

// عناوين المعايير حسب ترتيبها في تقرير التقييم الذاتي.
const criteria = [
  {
    title: 'إدارة البرنامج الأكاديمي',
    subcriteria: [
      'التخطيط الأكاديمي',
      'الرسالة والأهداف',
      'النزاهة والشفافية',
      'أعضاء هيئة التدريس والكوادر المساندة',
    ],
  },
  {
    title: 'التعلم والتعليم',
    subcriteria: [
      'الخطة الدراسية',
      'استراتيجيات التعليم والتعلم',
      'البيئة التعليمية',
      'القياس والتقويم',
    ],
  },
  {
    title: 'البحث العلمي والايفاد والابتكار',
    subcriteria: [
      'البحث العلمي',
      'الابتعاث والايفاد',
      'الابتكار وبراءات الاختراع',
    ],
  },
  {
    title: 'الطلبة',
    subcriteria: [
      'التمكين والإرشاد الطلابي',
      'الخدمات الطلابية',
      'العلاقة مع الخريجين وأرباب العمل',
      'قبول الطلبة والانتقال',
      'سمات الخريجين ومخرجات التعلم',
    ],
  },
  {
    title: 'الشراكة مع المجتمع والعلاقات الخارجية',
    subcriteria: [
      'متطلبات سوق العمل',
      'العلاقات مع المجتمع المحلي والعلاقات الخارجية',
    ],
  },
  {
    title: 'التقييم الذاتي والتطوير المستمر',
    subcriteria: [
      'إدارة ضمان الجودة في البرنامج',
      'فاعلية التقييم',
      'التدقيق الداخلي والخارجي',
      'المراجعة الدورية',
      'المقارنة المرجعية',
    ],
  },
];

const ordinals = ['الأول', 'الثاني', 'الثالث', 'الرابع', 'الخامس', 'السادس'];
const programFileItems = [
  'رسالة البرنامج',
  'أهداف البرنامج',
  'موجز عن البرنامج',
  'التغيرات في البيئة الداخلية والخارجية للبرنامج',
  'أبرز إنجازات البرنامج والجوائز التي حصل عليها',
  'حالة الاعتماد للبرنامج',
  'إجمالي الساعات المعتمدة',
  'المجالات المعرفية للبرنامج',
  'الشهادات/ المؤهل الممنوح (بكالوريوس)',
  'الفروع التي تقدم البرنامج',
  'البيانات الإحصائية للبرنامج التعليمي',
];

// محتوى الصفحة الرئيسية الحالي.
const reportContent = {
  'home-basic': {
    content: `
<table style="width:100%;">
<colgroup>
<col style="width: 37%">
<col style="width: 62%">
</colgroup>
<tbody>
<tr class="even">
<td><strong><span dir="rtl">المؤسسة:</span></strong></td>
<td><span dir="rtl">جامعة اليرموك</span></td>
</tr>
<tr class="odd">
<td><strong><span dir="rtl">الكلية:</span></strong></td>
<td><span dir="rtl">الشريعة <strong>والدراسات الإسلامية</strong></span></td>
</tr>
<tr class="odd">
<td><strong><span dir="rtl">رئيس المؤسسة: التعليمية:</span></strong></td>
<td><span dir="rtl">أ. د. مالك الشرايري</span></td>
</tr>
<tr class="even">
<td><strong><span dir="rtl">عميد الكلية:</span></strong></td>
<td><span dir="rtl">أ. د. محمد زهير المحمد</span></td>
</tr>
<tr class="odd">
<td><strong><span dir="rtl">منسق التقرير:</span></strong></td>
<td><span dir="rtl">د. خلود طنش</span></td>
</tr>
</tbody>
</table>
<p><strong><span dir="rtl">المواقع الالكترونية:</span></strong></p>
<p><strong><span dir="rtl">موقع جامعة اليرموك الالكتروني:</span></strong></p>
<p><a href="https://www.yu.edu.jo/"><strong>https://www.yu.edu.jo<span dir="rtl">/</span></strong></a></p>
<p><strong><span dir="rtl">موقع كلية الشريعة والدراسات الإسلامية الالكتروني:</span></strong></p>
<p><a href="https://sharia.yu.edu.jo/index.php/2022-10-10-07-22-35/islamiceco-dept-ar"><strong>https://sharia.yu.edu.jo/index.php/2022-10-10-07-22-35/islamiceco-dept-ar</strong></a></p>
<p><strong><span dir="rtl">نموذج رقم (</span>3<span dir="rtl">)</span></strong></p>
<p><strong><span dir="rtl">تقرير الدراسة الذاتية للبرنامج</span></strong></p>
<p><strong><span dir="rtl">للحصول على الاعتماد الأردني للبرامج الأكاديمية</span></strong></p>
<table>
<colgroup>
<col style="width: 42%">
<col style="width: 57%">
</colgroup>
<tbody>
<tr class="odd">
<td><strong><span dir="rtl">رقم الطلب</span></strong></td>
<td><span dir="rtl"></span></td>
</tr>
<tr class="even">
<td><strong><span dir="rtl">المؤسسة:</span></strong></td>
<td><span dir="rtl">جامعة اليرموك</span></td>
</tr>
<tr class="odd">
<td><strong><span dir="rtl">الكلية:</span></strong></td>
<td><span dir="rtl">الشريعة <strong>والدراسات الإسلامية</strong></span></td>
</tr>
<tr class="even">
<td><strong><span dir="rtl">البرنامج :</span></strong></td>
<td><span dir="rtl">الاقتصاد والمصارف الإسلامية</span></td>
</tr>
<tr class="odd">
<td><strong><span dir="rtl">البرنامج:</span></strong></td>
<td><span dir="rtl">بكالوريوس الاقتصاد والمصارف الإسلامية</span></td>
</tr>
<tr class="even">
<td><strong><span dir="rtl">تاريخ إعداد التقرير:</span></strong></td>
<td><span dir="rtl"></span>1 <span dir="rtl">/</span> 11 <span dir="rtl">/</span>2026</td>
</tr>
<tr class="odd">
<td><strong><span dir="rtl">المدة الزمنية التي يغطيها التقرير بالسنوات*</span></strong></td>
<td><span dir="rtl">خمس سنوات</span></td>
</tr>
<tr class="even">
<td><strong><span dir="rtl">مدير مكتب الاعتماد/ضمان الجودة</span></strong></td>
<td><span dir="rtl">أ.د. أحمد منصور العمري</span></td>
</tr>
<tr class="odd">
<td><strong><span dir="rtl">البريد الإلكتروني:</span></strong></td>
<td>aomari@yu.edu.jo</td>
</tr>
<tr class="even">
<td><strong><span dir="rtl">الهاتف:</span></strong></td>
<td>02/7211111</td>
</tr>
<tr class="odd">
<td><strong><span dir="rtl">عميد الكلية</span></strong></td>
<td><span dir="rtl">أ.د محمد طلافحة</span></td>
</tr>
<tr class="even">
<td><strong><span dir="rtl">البريد الإلكتروني:</span></strong></td>
<td><a href="mailto:tlafha@yu.edu.jo">tlafha@yu.edu.jo</a></td>
</tr>
<tr class="odd">
<td><strong><span dir="rtl">الهاتف:</span></strong></td>
<td>02/7211111 <span dir="rtl">فرعي:</span>5414</td>
</tr>
<tr class="even">
<td><strong><span dir="rtl">مساعد العميد لشؤون الجودة</span></strong></td>
<td><span dir="rtl">د. نهيل صالح</span></td>
</tr>
<tr class="odd">
<td><strong><span dir="rtl">البريد الإلكتروني:</span></strong></td>
<td>naheel.saleh@yu.edu.jo</td>
</tr>
<tr class="even">
<td><strong><span dir="rtl">الهاتف:</span></strong></td>
<td>02/7211111 <span dir="rtl">فرعي:</span>5351</td>
</tr>
<tr class="odd">
<td><strong><span dir="rtl">رئيس البرنامج:</span></strong></td>
<td><span dir="rtl">د. أمجد لطايفة</span></td>
</tr>
<tr class="even">
<td><strong><span dir="rtl">البريد الإلكتروني:</span></strong></td>
<td><a href="mailto:amjad.s@yu.edu.jo">amjad.s@yu.edu.jo</a></td>
</tr>
<tr class="odd">
<td><strong><span dir="rtl">الهاتف:</span></strong></td>
<td>02/7211111 <span dir="rtl">فرعي:</span>5508</td>
</tr>
</tbody>
</table>
<p><span dir="rtl">*المدة الزمنية للتقرير يجب أَلّا تقل عن سنتين دراسيتين، وأَلّا تزيد عن خمس سنوات دراسية.</span></p>
`,
  },
  'home-summary': {
    content: `
<table>
<colgroup>
<col style="width: 100%">
</colgroup>
<tbody>
<tr class="odd">
<td><p><span dir="rtl"><strong>المقدمة:</strong></span></p>
<p><span dir="rtl">تتضمن الدراسة الذاتية لبرنامج الاقتصاد والمصارف الإسلامية تقييمًا شاملًا يهدف إلى ضمان استيفاء البرنامج لمعايير الجودة التي وضعتها هيئة الاعتماد وضمان الجودة لمؤسسات التعليم العالي (</span>AQACHEI<span dir="rtl">). وتحدد هذه العملية نقاط القوة والضعف في البرنامج، وتضع خططًا للتحسين والتطوير، بهدف الارتقاء بالجودة الأكاديمية للبرنامج بما يعود بالنفع على الطلاب والمجتمع. ويعكس هذا التقرير جهدًا شاملًا ومنسقًا جيدًا يهدف إلى الحفاظ على التميز الأكاديمي، ويغطي الفترة من</span> 2021 <span dir="rtl">إلى</span> 2025<span dir="rtl">. وقد تحقق ذلك من خلال التعاون الفعال بين أعضاء هيئة التدريس والهيئة الإدارية والطلاب والجهات المعنية الخارجية.</span></p>
<p><strong><span dir="rtl">المنهجية:</span></strong></p>
<p><span dir="rtl">أُعِدَّ تقرير الدراسة الذاتية بإشراف رئيس قسم الاقتصاد والمصارف الإسلامية، الأستاذ الدكتور إبراهيم عبادة، والدكتورة خلود طنش، بناءً على توجيهات العميد ومساعده لشؤون ضمان الجودة، وقد ساهم أعضاء هيئة التدريس بفاعلية في هذه العملية من خلال تشكيل لجان فرعية، كُلِّفت كلٌّ منها بمعالجة معايير الاعتماد المحددة، وفقًا لخبرة وتجربة أعضائها.</span></p>
<p><span dir="rtl">بدأت عملية الإعداد بجمع البيانات وتنظيم سير العمل، واستُخدمت نماذج معتمدة لضمان توافقها مع معايير الاعتماد الوطنية. وكانت اللجان الفرعية مسؤولة عن صياغة الأقسام الأولية من التقرير وفقًا للمعايير المطلوبة. وعُقدت اجتماعات أسبوعية بين رؤساء اللجان لمناقشة التقدم المُحرز، ومشاركة المستجدات، وحل الإشكالات التي قد تنشأ خلال مرحلة الصياغة بشكل منهجي.</span></p>
<p><span dir="rtl">وبعد التجميع الأولي، خضع التقرير لمرحلة مراجعة وتنقيح. راجعت الدكتورة خلود طنش المسودة الأولية وأجرت التعديلات اللازمة لتحسين وضوحها وتماسكها. ثمََ تمت مواءمة التقرير مع ملاحقه، وأُدرجت ملاحظات أعضاء هيئة التدريس في المراجعات اللاحقة لضمان اكتماله ودقته.</span></p>
<p><strong><span dir="rtl">نقاط القوة والإنجازات:</span></strong></p>
<p><span dir="rtl">حقق برنامج الاقتصاد والمصارف الإسلامية تقدمًا ملحوظًا في تحسين الجودة الأكاديمية وبيئة التعلم. ويقدم البرنامج تعليماً أكاديمياً منظماً يعكس الالتزام بالمعايير العلمية والتربوية، ويغطي مجالات معرفية عدة وهي: النظرية الاقتصادية، وفقه المعاملات، والتطبيقات الاقتصادية، والمصارف الإسلامية والأسواق المالية والشركات والمحاسبة، وذلك ضمن خطة دراسية متوازنة، كما ويتميز البرنامج بكفاءة أعضاء هيئة التدريس، ووضوح الهيكل الأكاديمي، كما قام القسم من خلال الكلية بتحديث القاعات الدراسية بالتقنيات الحديثة، وتحديث المناهج الدراسية لتشمل مواضيع ناشئة مثل: الذكاء الاصطناعي وتطبيقاته في الاقتصاد والمصارف الاسلامية.</span></p>
<p><span dir="rtl">علاوة على ذلك، يواصل القسم إظهار التزامه بالتميز الأكاديمي من خلال الاعتراف المستمر ببرامجه على المستويين الوطني والدولي. حيث تم اعتماد برنامج البكالوريوس في الاقتصاد والمصارف الإسلامية رسميًا في المستوى</span> 7 <span dir="rtl">ضمن الإطار الوطني للمؤهلات.</span></p>
<p><span dir="rtl">وأظهر التقييم الذاتي أن البرنامج ينفذ بمستوى جيد جداً من الجودة، خاصة في الجوانب المعرفية والالتزام الأكاديمي، ودقة الإجراءات الإدارية، كما أجريت استبانات دورية وتحليلات بيانية داخل القسم ساعدت في تحديد جوانب القوة، والجوانب التي تحتاج للتحسين، وخلص التقرير إلى جملة من التوصيات التطويرية التي سيتم تنفيذها بعد صدور تقرير لجنة الاعتماد الوطني، مع تعهد القسم الكامل لتفعيل خطة تحسينية تتضمن آليات واضحة، ومؤشرات قابلة للقياس بالتنسيق مع وحدة الجودة في الكلية.</span></p>
<p><span dir="rtl">ويسعى البرنامج للحصول على الاعتماد الأردني للبرامج الأكاديمية. ويؤكد استعداده الدائم للتطوير المستمر.</span></p>
<p><strong><span dir="rtl">التحديات ومجالات التحسين</span></strong></p>
<p><span dir="rtl">يُدرك برنامج الاقتصاد والمصارف الإسلامية وجود العديد من المجالات الرئيسية التي تتطلب مزيدًا من التطوير لتعزيز الجودة الشاملة للبيئة الأكاديمية والمهنية وهي:</span></p>
<p><span dir="rtl">أولاً: يسعى البرنامج إلى تحسين خدمات الإرشاد الطلابي والدعم المهني، بما يُمكّن الطلاب من الحصول على توجيه جيد والاستعداد للوظائف من خلال الإرشاد والتدريب.</span></p>
<p><span dir="rtl">ثانيًا: يسعى البرنامج إلى بناء شراكات دولية أقوى في مجال البحث والتبادل الطلابي، مما يُتيح للطلاب وأعضاء هيئة التدريس خبرة عالمية أوسع.</span></p>
<p><span dir="rtl">ثالثًا: يُخطط البرنامج إنشاء المزيد من المقررات الدراسية التي تجمع بين موضوعات الاقتصاد والمصارف الإسلامية ومجالات أخرى، مثل: تكنولوجيا المعلومات، لمساعدة الطلاب على اكتساب المهارات اللازمة لسوق العمل اليوم.</span></p>
<p><span dir="rtl">رابعاً: السعي لتوقيع الاتفاقيات مع الشركات والبنوك الاسلامية لتوفير فرص تدريب عملي عالية الجودة للطلاب، مما يُساعدهم على اكتساب خبرة عملية حقيقية قبل التخرج.</span></p>
<p><strong><span dir="rtl">الخاتمة:</span></strong></p>
<p><span dir="rtl">كان لعملية الدراسة الذاتية دورٌ فعّال في إبراز الإنجازات والمجالات التي تحتاج إلى تطوير في قسم الاقتصاد والمصارف الإسلامية بجامعة اليرموك. ومن خلال تطبيق التوصيات المقترحة وخطط العمل الاستراتيجية.</span></p></td>
</tr>
</tbody>
</table>
`,
  },
  'home-file-0': {
    content: `
<p><span dir="rtl">يسعى برنامج الاقتصاد والمصارف الإسلامية في جامعة اليرموك إلى إعداد الكوادر البشرية المؤهلة المدربة المتوافقة مع حاجات سوق العمل في مجالات العمل المصرفي والمؤسسات الاقتصادية والتعليم والإفتاء والقضاء، وتقوم بدورها الفاعل في خدمة المجتمع، من خلال مواكبة المستجدات الاقتصادية والمصرفية، وفق قيم الأصالة والمعاصرة.</span></p>
<p><span dir="rtl"><strong>الرؤية:</strong> برنامج رائد في تخريج كفاءات علمية متخصصة في الاقتصاد والمصارف الإسلامية بما يتفق مع قيم الصالة والمعاصرة والاعتدال.</span></p>
`,
  },
  'home-file-1': {
    content: `
<p><span dir="rtl"> </span>1<span dir="rtl">. تزويد الطالب بالمعرفة الشاملة والمتكاملة والنظريات الأساسية في مجال الاقتصاد والمصارف الإسلامية.</span></p>
<blockquote>
<p>2<span dir="rtl">. تطوير مهارات الطالب الإدراكية وقدرته على التعلم الذاتي والبحث العلمي في مجال الاقتصاد والمصارف الإسلامية.</span></p>
<p>3<span dir="rtl">. تمكين الطلاب من تطبيق المعرفة النظرية للمالية الإسلامية.</span></p>
<p>4<span dir="rtl">. رفد مؤسسات المجتمع بالمختصين في مجالات الاقتصاد الإسلامي والمصارف الإسلامية.</span></p>
<p>5<span dir="rtl">. تمكين الطالب من القيام بأدوار إيجابية فاعلة في مجتمعه وبيئة عمله في مجال الاقتصاد والمصارف الإسلامية، وموائمة مستجدات العصر.</span></p>
</blockquote>
`,
  },
  'home-file-2': {
    content: `
<p><span dir="rtl"> أنشئ برنامج الاقتصاد والمصارف الإسلامية مع مطلع العام الجامعي</span> 2001<span dir="rtl">\\</span>2002 <span dir="rtl">بقرار من مجلس العمداء رقم (</span>1/2001<span dir="rtl">)، لمنح درجة البكالوريوس في الاقتصاد والمصارف الإسلامية</span></p>
<p><span dir="rtl">ويعد برنامج الاقتصاد والمصارف الإسلامية من البرامج الرائدة علمياً كباقي برامج كلية الشريعة والدراسات الإسلامية، إذ يسعى إلى توفير بيئة تعليميّة ملائمة لإعداد الكوادر المؤهلة والمدربة التي يحتاجها المجتمع وتتوافق مع حاجات سوق العمل ومتطلباته، وذلك لتلبية الحاجة إلى متخصصين في الاقتصاد الإسلامي والمصارف الإسلامية ممن يجمعون بين المعرفة في علوم الاقتصاد وعلوم الشريعة، خاصة بعد نمو هذا العلم وظهور النماذج التطبيقية لبعض مسائله وأحكامه، وتزايد الاهتمام به على المستوى المحلي والإسلامي والعالمي، لتقوم بدورها الفاعل في خدمة المجتمع، وفق قيم الأصالة والمعاصرة، الأمر الذي يسهم في مدّ جسور التعاون والتكامل مع المجتمع المحليّ والجامعيّ.</span> <a href="https://yarmoukuniversity2014-my.sharepoint.com/:w:/g/personal/sharia_quality_yu_edu_jo/EeM_qiNwQ9pPlcelxAszi4QB8S4l3VcrvLvRM_cXgbsARg?e=hJoG0t"><span dir="rtl">مرفق وصف البرنامج / نموذج</span> 3 <span dir="rtl"></span></a></p>
<p><span dir="rtl">ويتكون برنامج البكالوريوس في الاقتصاد والمصارف الإسلامية من (</span>132<span dir="rtl">) ساعة معتمدة، وتم تقسيم الخطة وفقاً للتصنيفات الآتية: مقررات الجامعة الإجبارية (</span>15 <span dir="rtl">ساعة)، مقررات الجامعة الاختيارية (</span>12 <span dir="rtl">ساعة)، مقررات الكلية الإجبارية (</span>24 <span dir="rtl">ساعة)، مقررات التخصص الإجبارية (</span>72 <span dir="rtl">ساعة)، مقررات التخصص الاختيارية (</span> 9 <span dir="rtl">ساعة)، كما يدرس البرنامج خطته باللغة العربية، وتقع ضمن مجموعة مقررات تغطي أربعة أعوام (</span>8 <span dir="rtl">مستويات) بشكل تدريجي، ويتم تسهيل ذلك التدرج من خلال تسلسل محتوى مقررات البرنامج، والتي على أساسها تم وضع نظام المتطلبات السابقة لكل مقرر، بحيث يتمكن الطالب من الانتفال والتقدم من مستوى إلى الذي يليه. <a href="https://yarmoukuniversity2014-my.sharepoint.com/:w:/g/personal/sharia_quality_yu_edu_jo/ESl9hkci_DdCsTqojpG3QrsB6EoQg0P9ZhwIVHPDdiioYg?e=mNQ0Mm">مرفق خطة البرنامج</a></span></p>
`,
  },
  'home-file-3': {
    content: `
<p><span dir="rtl">شهد قسم الاقتصاد والمصارف الإسلامية مجموعة من التغييرات الداخلية، والخارجية التي استهدفت الارتقاء بجودة البرنامج الأكاديمي، وتعزيز جاهزية خريجيه لتلبية احتياجات القطاعات المالي والاقتصادي والمصرفي والتعليمي. وقد أسهمت هذه التغييرات في إعداد كوادر مهنية مؤهلة قادرة على مواكبة المستجدات التكنولوجية، والرقمية في مجالات الاقتصاد والتمويل الإسلامي بما يمكنهم من تحقيق التميز والريادة في سوق العمل.</span></p>
<p><strong><span dir="rtl">التغيرات في البيئة الداخلية للبرنامج والاعتمادات: أولاً</span>:</strong></p>
<p>1<span dir="rtl">. تمت الموافقة على تسكين مؤهل الاقتصاد والمصارف الإسلامية- برنامج البكالوريوس ضمن الإطار الوطني للمؤهلات (المستوى السابع) بتاريخ</span> 17<span dir="rtl">\\</span>3<span dir="rtl">\\</span>2025<span dir="rtl">. <a href="https://sharia.yu.edu.jo/index.php/2025-04-04-16-46-24/2025-04-04-19-28-49/2025-04-04-19-31-49">مرفق قرار التسكين</a></span></p>
<p>2<span dir="rtl">. التقدم بطلب الاعتماد الأردني لبرنامج البكالوريوس في الاقتصاد والمصارف الإسلامية للعام الجامعي</span> 2026<span dir="rtl">\\</span>2027<span dir="rtl">.</span></p>
<p><strong><span dir="rtl">الموارد البشرية</span>: -</strong></p>
<ol type="1">
<li><p><span dir="rtl">حَرَصَ قسم الاقتصاد والمصارف الإسلامية على الارتقاء بقدرات أعضاء هيئة التدريس من خلال دعم مشاركتهم المستمرة في المؤتمرات الدولية وورش العمل، والدورات التدريبية المتخصصة. <a href="https://yarmoukuniversity2014-my.sharepoint.com/:b:/g/personal/sharia_quality_yu_edu_jo/EROCmM-k83tIooE7NnwmGkkBnilJzRD46PS6Qq4-2dq0bw?e=tH0lvD">مرفق كتب المشاركة في المؤتمر</a></span></p></li>
<li><p><span dir="rtl">وخلال السنوات الخمس الماضية، استقبل قسم الاقتصاد والمصارف الإسلامية عدداً من أعضاء هيئة التدريس الجدد سواء ضمن برنامج التفرغ العلمي، أو من خلال التعيينات الأكاديمية الجديدة في القسم. <a href="https://yarmoukuniversity2014-my.sharepoint.com/:b:/g/personal/sharia_quality_yu_edu_jo/ERYRFOnzWVJJtsAaVGTPtsABg2udL3ICZ4vP-QPw0L7bLA?e=q0SDEg">مرفق كتب التعيين</a></span></p></li>
</ol>
<p><strong><span dir="rtl">تطوير البنية التحتية</span>: -</strong></p>
<ol type="1">
<li><p><span dir="rtl">تم استحداث قاعة مخصصة لمناقشات رسائل الماجستير والدكتوراه، وذلك بدعم من جهات مختلفة، حيث جهزت بكافة الأدوات والتقنيات الحديثة لتي ساهمت في تعزيز جودة العملية التعليمية والبحثية داخل القسم، وقد أطلق على هذه القاعات اسم المتبرعين تقديراً لدورهم الريادي في دعم العملية التعليمية، وذلك تأكيداً على أهمية الشراكة بين المؤسسات الأكاديمية، والقطاعات الأخرى سواء كانت فردية أو مؤسسية في خدمة المجتمع وتطوير المعرفة. <a href="https://yarmoukuniversity2014-my.sharepoint.com/:b:/g/personal/sharia_quality_yu_edu_jo/EeOR99vewaJJld60kOG_NrgBC9iS3iRjZ8P1KD2Y7Dgvcw?e=y31Tfw">مرفق استحداث قاعة الراجحي</a>. / <a href="https://yarmoukuniversity2014-my.sharepoint.com/:i:/g/personal/sharia_quality_yu_edu_jo/ETx37EC5iBdNrzZq2xfpt_wBbDvzpEj-5WDg1XjIsOn26A?e=lq6zth">مرفق استحداث قاعة الكيلاني</a></span></p></li>
<li><p><span dir="rtl">شهدت القاعات الدراسية تحسينات كبيرة، شملت استبدال البنية التحتية القديمة، ودمج أدوات التدريس الحديثة. وقد ساهمت هذه التحسينات في خلق بيئة تعليمية أكثر راحة وفعالية، بما يتماشى مع المعايير التعليمية واستراتيجيات التدريس الحالية. <a href="https://yarmoukuniversity2014-my.sharepoint.com/:i:/g/personal/sharia_quality_yu_edu_jo/IQARzrCR0EF0SYLFxaYIxseqAfBk_VtxqgfL0z4mIIW1zUA?e=lNHlTj">مرفق للقاعات الذكية</a>/ مرفق تحديث مصلى الأبرار</span></p></li>
<li><p><span dir="rtl">يتميز برنامج الاقتصاد والمصارف الإسلامية بخطة دراسية متوازنة، ومتعددة المعارف، ويلتزم بمراجعة وتحديث مقرَّراته الدراسية باستمرار، حيث قام بمراجعة الخطة مرتين خلال السنوات الخمس الماضية لضمان مواءمتها مع أحدث التطورات ومتطلبات سوق العمل. ويستند القسم في تحديثاته على ملاحظات أصحاب العمل، والتواصل مع المجلس الاستشاري، وإجراء عملية تقييم شاملة تُقارن البرنامج بنظرائه في المؤسسات الرائدة محليًا ودوليًا. <a href="https://yarmoukuniversity2014-my.sharepoint.com/:w:/g/personal/sharia_quality_yu_edu_jo/ESl9hkci_DdCsTqojpG3QrsB6EoQg0P9ZhwIVHPDdiioYg?e=czVRdA">مرفق خطة البرنامج</a>/</span> <a href="https://yarmoukuniversity2014-my.sharepoint.com/:w:/g/personal/sharia_quality_yu_edu_jo/EeM_qiNwQ9pPlcelxAszi4QB8S4l3VcrvLvRM_cXgbsARg?e=U9sz6m"><span dir="rtl">مرفق وصف البرنامج نموذج</span> 3 <span dir="rtl"></span></a><span dir="rtl">/ مرفق</span> <a href="https://yarmoukuniversity2014-my.sharepoint.com/:w:/g/personal/sharia_quality_yu_edu_jo/IQBBeIiDInKmSrIEuk3_mnbbARAfPLf9UMm9Jw7AVKqzwr8?e=U7NwKk"><span dir="rtl">الخطة المعدلة لمساق الذكاء الاصطناعي</span></a> <span dir="rtl"></span></p></li>
</ol>
<p><strong><span dir="rtl">ثانياً: التغيرات في البيئة الخارجية للبرنامج</span></strong></p>
<p><span dir="rtl">أثرت العديد من التغييرات الخارجية على برنامج الاقتصاد والمصارف الإسلامية في السنوات الخمس الأخيرة، وكان لهذه التأثيرات سهمة إيجابية على البرنامج، ومن ذلك:</span></p>
<ol type="1">
<li><p><span dir="rtl">تأثير جائحة كوفيد-</span>19<span dir="rtl">: أحدثت جائحة كوفيد-</span>19 <span dir="rtl">اضطرابًا كبيرًا في التعليم العالي، مما دفع إلى تحول سريع نحو نماذج التعلم الإلكتروني والمدمج، وقد تكيف برنامج الاقتصاد والمصارف الإسلامية مع الوضع من خلال دمج الأدوات والمنصات الرقمية لضمان استمرارية التدريس والتعلم <a href="https://elearning.yu.edu.jo/login/index.php">(منصة التعلم الالكتروني).</a></span></p></li>
<li><p><span dir="rtl">التقدم التكنولوجي: يلتزم برنامج الاقتصاد والمصارف الاسلامية بمواكبة التحولات التكنولوجية المتسارعة. وتماشيًا مع الرؤية الاستراتيجية للجامعة، قام البرنامج بتحديث مناهجه الدراسية لتشمل المواضيع المستجدة ذات الصلة والتطبيقات العملية. ويشمل ذلك دمج المقررات المتقدمة، ودمج التقنيات المتطورة في التدريس، مما يضمن إعداد الخريجين جيدًا لتلبية متطلبات بيئات العمل الحديثة. <a href="https://yarmoukuniversity2014-my.sharepoint.com/:w:/g/personal/sharia_quality_yu_edu_jo/IQBBeIiDInKmSrIEuk3_mnbbARAfPLf9UMm9Jw7AVKqzwr8?e=U7NwKk">خطط محدثة (ادخال مساق مقدمة في الذكاء الاصطناعي، وتطبيقات الذكاء الاصطناعي)</a></span></p></li>
<li><p><span dir="rtl">العناية بردود الفعل من أصحاب العمل: أشارت ملاحظات أصحاب وجهات العمل إلى وجود فجوات في: المهارات الشخصية والقيادة والخبرة العملية، مما شجع البرنامج على دمج مكونات التطوير المهني والتدريب العملي للطلاب، بهدف تجهيز الخريجين بشكل أفضل لسوق العمل ورفع كفاءة البرنامج. <a href="https://yarmoukuniversity2014-my.sharepoint.com/:b:/g/personal/sharia_quality_yu_edu_jo/EVJ7V0asOKBJrfsO5KODBF0BXEqwdNUBU0z9W7Rb50t_3A?e=i71pFX">مرفق اليوم الوظيفي</a>/ <a href="https://yarmoukuniversity2014-my.sharepoint.com/:b:/g/personal/sharia_quality_yu_edu_jo/EToBNSw74H5BqaFoggjM7kYBeIPBs1pBNPdRnM0ztgsaQw?e=O61ZS7">مرفق مذكرة تعاون مع جهات العمل</a></span></p></li>
</ol>
<p><span dir="rtl">ويسعى البرنامج إلى استحداث وتطوير برامج أكاديمية نوعية تتوافق مع المتطلبات المحلية والإقليمية، وتسهم في إعداد خريجين يمتلكون الكفايات العلمية والمهارية والقيمية اللازمة للتميز في مجالات الدعوة والتعليم والبحث العلمي وخدمة المجتمع، كما ويولي البرنامج اهتمامًا بتطوير أساليب التعليم والتعلم والتقويم، وتشجيع البحث العلمي في القضايا والنوازل المعاصرة.</span></p>
`,
  },
  'home-file-4': {
    content: `
<p><strong><span dir="rtl">نقاط القوة والإنجازات:</span></strong></p>
<p><span dir="rtl">حقق برنامج الاقتصاد والمصارف الإسلامية تقدمًا ملحوظًا في تحسين الجودة الأكاديمية وبيئة التعلم. ويقدم البرنامج تعليماً أكاديمياً منظماً يعكس الالتزام بالمعايير العلمية والتربوية، ويغطي مجالات معرفية عدة وهي: النظرية الاقتصادية، وفقه المعاملات، والتطبيقات الاقتصادية، والمصارف الإسلامية والأسواق المالية والشركات والمحاسبة، وذلك ضمن خطة دراسية متوازنة، كما ويتميز البرنامج بكفاءة أعضاء هيئة التدريس، ووضوح الهيكل الأكاديمي، كما قام القسم من خلال الكلية بتحديث القاعات الدراسية بالتقنيات الحديثة، وتحديث المناهج الدراسية لتشمل مواضيع ناشئة مثل: الذكاء الاصطناعي وتطبيقاته في الاقتصاد والمصارف الاسلامية.</span></p>
<p><span dir="rtl">علاوة على ذلك، يواصل القسم إظهار التزامه بالتميز الأكاديمي من خلال الاعتراف المستمر ببرامجه على المستويين الوطني والدولي. حيث تم اعتماد برنامج البكالوريوس في الاقتصاد والمصارف الإسلامية رسميًا في المستوى</span> 7 <span dir="rtl">ضمن الإطار الوطني للمؤهلات.</span></p>
<p><span dir="rtl">وأظهر التقييم الذاتي أن البرنامج ينفذ بمستوى جيد جداً من الجودة، خاصة في الجوانب المعرفية والالتزام الأكاديمي، ودقة الإجراءات الإدارية، كما أجريت استبانات دورية وتحليلات بيانية داخل القسم ساعدت في تحديد جوانب القوة، والجوانب التي تحتاج للتحسين، وخلص التقرير إلى جملة من التوصيات التطويرية التي سيتم تنفيذها بعد صدور تقرير لجنة الاعتماد الوطني، مع تعهد القسم الكامل لتفعيل خطة تحسينية تتضمن آليات واضحة، ومؤشرات قابلة للقياس بالتنسيق مع وحدة الجودة في الكلية.</span></p>
<p><span dir="rtl">ويسعى البرنامج للحصول على الاعتماد الأردني للبرامج الأكاديمية. ويؤكد استعداده الدائم للتطوير المستمر.</span></p>
`,
  },
  'home-file-5': {
    content: `
<p><span dir="rtl">تم تسكين برنامج البكالوريوس في الاقتصاد والمصارف الإسلامية على المستوى السابع ضمن الإطار الوطني للمؤهلات بتاريخ</span> 17<span dir="rtl">\\</span>3<span dir="rtl">\\</span>2025<span dir="rtl">. <a href="https://sharia.yu.edu.jo/index.php/2025-04-04-16-46-24/2025-04-04-19-28-49/2025-04-04-19-31-49">مرفق قرار التسكين</a></span></p>
`,
  },
  'home-file-6': {
    content: `
<p colspan="2">7.1 <span dir="rtl">إجمالي الساعات المعتمدة (</span>132<span dir="rtl">)</span></p>
`,
  },
  'home-file-7': {
    content: `
<table>
<colgroup>
<col style="width: 56%">
<col style="width: 43%">
</colgroup>
<tbody>
<tr class="even">
<td><strong><span dir="rtl">المجال المعرفي</span></strong></td>
<td><p><strong><span dir="rtl">إجمالي الساعات المعتمدة</span></strong></p>
<p><strong><span dir="rtl">(لكل مجال)</span></strong></p></td>
</tr>
<tr class="odd">
<td><ol type="1">
<li><p><span dir="rtl">متطلبات الجامعة اجبارية واختيارية</span></p></li>
</ol></td>
<td><span dir="rtl">(</span>27<span dir="rtl">) ساعة</span></td>
</tr>
<tr class="even">
<td><ol start="2" type="1">
<li><p><span dir="rtl">متطلبات الكلية الاجبارية</span></p></li>
</ol></td>
<td><span dir="rtl">(</span>24<span dir="rtl">) ساعة</span></td>
</tr>
<tr class="odd">
<td><ol start="3" type="1">
<li><p><span dir="rtl">النظرية الاقتصادية</span></p></li>
</ol></td>
<td><span dir="rtl">(</span>21<span dir="rtl">) ساعة</span></td>
</tr>
<tr class="even">
<td><ol start="4" type="1">
<li><p><span dir="rtl">الاقتصاد التطبيقي</span></p></li>
</ol></td>
<td><span dir="rtl">(</span>24<span dir="rtl">) ساعة</span></td>
</tr>
<tr class="odd">
<td><span dir="rtl"></span>5<span dir="rtl">. فقه المعاملات الإسلامية</span></td>
<td><span dir="rtl">(</span>6<span dir="rtl">) ساعات</span></td>
</tr>
<tr class="even">
<td><span dir="rtl"></span>6<span dir="rtl">. الاقتصاد الرياضي والاحصاء</span></td>
<td><span dir="rtl">(</span>6<span dir="rtl">) ساعات</span></td>
</tr>
<tr class="odd">
<td><span dir="rtl">المجموع</span></td>
<td><p><span dir="rtl">؟؟؟؟</span></p>
</td>
</tr>
</tbody>
</table>
`,
  },
  'home-file-8': {
    content: `
<table>
<colgroup>
<col style="width: 56%">
<col style="width: 43%">
</colgroup>
<tbody>
<tr class="odd">
<td><strong><span dir="rtl">الشهادات/ المؤهل الممنوح</span></strong></td>
<td><strong><span dir="rtl">إجمالي الساعات المعتمدة</span></strong></td>
</tr>
<tr class="even">
<td><ol type="1">
<li><p><span dir="rtl">.</span>1<span dir="rtl">برنامج البكالوريوس في الاقتصاد والمصارف الإسلامية</span></p></li>
</ol></td>
<td>132 <span dir="rtl">ساعة</span></td>
</tr>
</tbody>
</table>
`,
  },
  'home-file-9': {
    content: `
<ol type="1">
<li><p><span dir="rtl">الفرع العلمي</span></p></li>
<li><p><span dir="rtl">الفرع الأدبي والشرعي</span></p></li>
<li><p><span dir="rtl">فرع الادارة المعلوماتية</span></p></li>
<li><p><span dir="rtl">القانون والشريعة (الحقل الجديد)</span></p></li>
</ol>
`,
  },
  'home-file-10': {
    content: `
<p><strong>1.11.1 <span dir="rtl">تطور أعداد الطلاب الملتحقين بالبرنامج</span></strong></p>
<h1 class="عنوان-جدول-المحتويات" id="الجدول-رقم-0-1"><strong><span dir="rtl">الجدول رقم (</span>0<span dir="rtl">-</span>1<span dir="rtl">)</span></strong></h1>
<p><strong><span dir="rtl">تطور أعداد الطلاب الملتحقين بالبرنامج</span></strong></p>
<table>
<colgroup>
<col style="width: 28%">
<col style="width: 9%">
<col style="width: 10%">
<col style="width: 14%">
<col style="width: 12%">
<col style="width: 12%">
<col style="width: 0%">
<col style="width: 12%">
</colgroup>
<tbody>
<tr class="odd">
<td colspan="2"><strong><span dir="rtl">الطلاب</span></strong></td>
<td><p><strong><span dir="rtl">قبل عامين</span></strong></p>
<h1 id="section" class="عنوان-جدول-المحتويات"><strong>(2023)</strong></h1></td>
<td><p><strong><span dir="rtl">العام الماضي</span></strong></p>
<h1 id="section-1" class="عنوان-جدول-المحتويات"><strong>(2024)</strong></h1></td>
<td><p><strong><span dir="rtl">العام الحالي</span></strong></p>
<h1 id="section-2" class="عنوان-جدول-المحتويات"><strong>(2025)</strong></h1></td>
<td colspan="2"><p><strong><span dir="rtl">المتوقع</span></strong></p>
<p><span dir="rtl"><strong>بعد عام</strong></span></p>
<h1 id="section-3" class="عنوان-جدول-المحتويات"><strong>(2026)</strong></h1></td>
<td><p><strong><span dir="rtl">المتوقع</span></strong></p>
<p><strong><span dir="rtl">بعد عامين</span></strong></p>
<h1 id="section-4" class="عنوان-جدول-المحتويات"><strong>(2027)</strong></h1></td>
</tr>
<tr class="even">
<td rowspan="3"><p><strong><span dir="rtl">عدد الطلاب</span></strong></p>
<p><strong><span dir="rtl">المخطط التحاقهم بالبرنامج</span></strong></p></td>
<td><strong><span dir="rtl">ذكور</span></strong></td>
<td>415</td>
<td>405</td>
<td>344</td>
<td>362</td>
<td colspan="2">380</td>
</tr>
<tr class="odd">
<td><strong><span dir="rtl">إناث</span></strong></td>
<td>594</td>
<td>530</td>
<td>454</td>
<td>476</td>
<td colspan="2">500</td>
</tr>
<tr class="even">
<td><strong><span dir="rtl">الإجمالي</span></strong></td>
<td><strong>1009</strong></td>
<td><strong>935</strong></td>
<td><strong>798</strong></td>
<td><strong>838</strong></td>
<td colspan="2"><strong>880</strong></td>
</tr>
<tr class="odd">
<td rowspan="3"><p><strong><span dir="rtl">العدد الكلي للطلاب</span></strong></p>
<p><span dir="rtl"><strong>الملتحقين بالبرنامج</strong></span></p></td>
<td><strong><span dir="rtl">ذكور</span></strong></td>
<td>377</td>
<td>368</td>
<td>313</td>
<td>279</td>
<td colspan="2">248</td>
</tr>
<tr class="even">
<td><strong><span dir="rtl">إناث</span></strong></td>
<td>540</td>
<td>482</td>
<td>412</td>
<td>367</td>
<td colspan="2">327</td>
</tr>
<tr class="odd">
<td><strong><span dir="rtl">الإجمالي</span></strong></td>
<td><strong>917</strong></td>
<td><strong>850</strong></td>
<td><strong>725</strong></td>
<td><strong>646</strong></td>
<td colspan="2"><strong>575</strong></td>
</tr>
<tr class="even">
<td rowspan="3"><p><strong><span dir="rtl">عدد الطلاب الدوليين</span></strong></p>
<p><strong><span dir="rtl">الملتحقين بالبرنامج</span></strong></p></td>
<td><strong><span dir="rtl">ذكور</span></strong></td>
<td>0</td>
<td>0</td>
<td>1</td>
<td>0</td>
<td colspan="2">1</td>
</tr>
<tr class="odd">
<td><strong><span dir="rtl">إناث</span></strong></td>
<td>4</td>
<td>3</td>
<td>2</td>
<td>2</td>
<td colspan="2">2</td>
</tr>
<tr class="even">
<td><strong><span dir="rtl">الإجمالي</span></strong></td>
<td><strong>4</strong></td>
<td><strong>3</strong></td>
<td><strong>3</strong></td>
<td><strong>2</strong></td>
<td colspan="2"><strong>3</strong></td>
</tr>
<tr class="odd">
<td rowspan="3"><p><strong><span dir="rtl">متوسط عدد الطلاب</span></strong></p>
<p><strong><span dir="rtl">في الشُعب الدراسية</span></strong></p></td>
<td><strong><span dir="rtl">ذكور</span></strong></td>
<td>20.0</td>
<td>20.4</td>
<td>20.3</td>
<td>20.3</td>
<td colspan="2">20.3</td>
</tr>
<tr class="even">
<td><strong><span dir="rtl">إناث</span></strong></td>
<td>28.6</td>
<td>26.7</td>
<td>26.8</td>
<td>26.7</td>
<td colspan="2">26.7</td>
</tr>
<tr class="odd">
<td><strong><span dir="rtl">الإجمالي</span></strong></td>
<td><strong>48.6</strong></td>
<td><strong>47.16</strong></td>
<td><strong>47.16</strong></td>
<td><strong>47.0</strong></td>
<td colspan="2"><strong>47.0</strong></td>
</tr>
<tr class="even">
<td rowspan="3"><strong><span dir="rtl">نسبة عدد الطلاب للهيئة التعليمية</span></strong></td>
<td><strong><span dir="rtl">ذكور</span></strong></td>
<td>22.17</td>
<td>26.28</td>
<td>24.07</td>
<td>18.6</td>
<td colspan="2">16.5</td>
</tr>
<tr class="odd">
<td><strong><span dir="rtl">إناث</span></strong></td>
<td>31.76</td>
<td>34.4</td>
<td>31.6</td>
<td>24.4</td>
<td colspan="2">21.8</td>
</tr>
<tr class="even">
<td><strong><span dir="rtl">الإجمالي</span></strong></td>
<td>53.9</td>
<td>60.7</td>
<td>55.7</td>
<td>43.06</td>
<td colspan="2">38<span dir="rtl">.</span></td>
</tr>
</tbody>
</table>
<table>
<colgroup>
<col style="width: 100%">
</colgroup>
<tbody>
<tr class="odd">
<td><blockquote>
<p><strong><span dir="rtl">الشكل رقم (</span>0<span dir="rtl">-</span>1<span dir="rtl">)</span></strong></p>
</blockquote>
<h1 id="تطور-أعداد-الملتحقين-بالبرنامج" class="عنوان-جدول-المحتويات"><strong><span dir="rtl">تطور أعداد الملتحقين بالبرنامج</span></strong></h1>
<blockquote>









<p><strong><span dir="rtl"><a href="https://yarmoukuniversity2014-my.sharepoint.com/:i:/g/personal/sharia_quality_yu_edu_jo/IQC30osRxHBzRL-gLoje9JHwATm9OXQTVU3l2MEZSLRqzMY?e=h8yac4">مرفق إحصائية المقبولين في البرنامج\\ دائرة القبول والتسجيل</a></span></strong></p>
<p><a href="https://yarmoukuniversity2014-my.sharepoint.com/:f:/g/personal/sharia_quality_yu_edu_jo/IgBwDdHmkFUuS6pjirNEtfaEAcAIQ6MopXb9oVm-LHRzAwA?e=bVWzS5"><strong><span dir="rtl">مرفق إحصائية عدد الطلاب في الشعب</span></strong></a></p>
</blockquote>
<p><strong><span dir="rtl">التعليق على البيانات:</span></strong></p>
<h1 id="منهجية-تحديد-خانة-الطلاب-المخطط-التحاقهم-في-البرنامج" class="عنوان-جدول-المحتويات"><strong><span dir="rtl">منهجية تحديد خانة الطلاب المخطط التحاقهم في البرنامج</span></strong></h1>
<p><span dir="rtl">تمثل الأرقام المدرجة تحت بند "عدد الطلاب المخطط التحاقهم بالبرنامج" الأهداف الاستراتيجية الطموحة التي وضعها القسم، وهي لا تعكس بالضرورة الأعداد الفعلية التي تحققت، بل تعكس الطاقة الاستيعابية والجهود الترويجية المستهدفة وفيما يلي كيف تم تقدير الأهداف الماضية والمستقبلية.</span></p>
<h1 id="الأهداف-الماضية-2023-2025-تم-تقدير-الأهداف-التخطيطية-للأعوام-الماضية-على-أساس-افتراض-أن-الخطة-الموضوعة-من-قبل-القسم-كانت-تتجاوز-الإنجاز-الفعلي-بنسبة-10-وذلك-يعكس-الطموح-الإداري-والفرص-المتاحة-في-السوق-التي-كان-يستهدفها-القسم.-وتم-توزيع-هذا-الهدف-الإجمالي-بناء-على-النسبة-النوعية-الفعلية-للالتحاق-في-كل-عام." class="عنوان-جدول-المحتويات"><span dir="rtl">الأهداف الماضية (</span>2023<span dir="rtl">-</span>2025<span dir="rtl">): تم تقدير الأهداف التخطيطية للأعوام الماضية على أساس افتراض أن الخطة الموضوعة من قبل القسم كانت تتجاوز الإنجاز الفعلي بنسبة</span> 10<span dir="rtl">%، وذلك يعكس الطموح الإداري والفرص المتاحة في السوق التي كان يستهدفها القسم. وتم توزيع هذا الهدف الإجمالي بناء على النسبة النوعية الفعلية للالتحاق في كل عام.</span></h1>
<h1 id="الأهداف-المستقبلية-2026-2027-على-الرغم-من-التناقص-الذي-أظهرته-الأعداد-الفعلية-في-الفترة-الماضية-فقد-قرر-القسم-وضع-هدف-تخطيطي-طموح-يعكس-خطط-الاستقطاب-والترويج-الجديدة-حيث-تم-تحديد-هدف-نمو-سنوي-بنسبة-5-بدءا-من-الهدف-المخطط-له-لعام-2025-ما-يشير-إلى-التزام-القسم-بتنفيذ-برامج-استقطاب-فعالة-لقلب-تجاه-التناقص-وتحقيق-النمو-المستدام." class="عنوان-جدول-المحتويات"><span dir="rtl">الأهداف المستقبلية (</span>2026<span dir="rtl">-</span>2027<span dir="rtl">): على الرغم من التناقص الذي أظهرته الأعداد الفعلية في الفترة الماضية، فقد قرر القسم وضع هدف تخطيطي طموح يعكس خطط الاستقطاب والترويج الجديدة، حيث تم تحديد هدف نمو سنوي بنسبة</span> 5<span dir="rtl">% بدءا من الهدف المخطط له لعام</span> 2025 <span dir="rtl">ما يشير إلى التزام القسم بتنفيذ برامج استقطاب فعالة لقلب تجاه التناقص وتحقيق النمو المستدام.</span> </h1>
<h1 id="منهجية-التنبؤ-بأعداد-الطلاب-الملتحقين-الكلي-والدوليين--في-البرنامج" class="عنوان-جدول-المحتويات"><strong>2<span dir="rtl">.منهجية التنبؤ بأعداد الطلاب الملتحقين –الكلي والدوليين- في البرنامج</span></strong></h1>
<h1 id="تم-تقدير-الأعداد-المتوقعة-للطلاب-المخطط-التحاقهم-بالبرنامج-للعامين-2026-2027-بالاعتماد-على-منهجية-تحليل-الاتجاه-التاريخ-وذلك-باستخدام-طريقة-نسبة-النمو-السنوية-المركبة-وقد-لوحظ-أن-الأعداد-الاجمالية-للطلاب-الملتحقين-قد-شهدت-تناقصا-خلال-الفترة-المرجعية-2023-2025." class="عنوان-جدول-المحتويات"><span dir="rtl">تم تقدير الأعداد المتوقعة للطلاب المخطط التحاقهم بالبرنامج للعامين (</span>2026<span dir="rtl">-</span>2027<span dir="rtl">) بالاعتماد على منهجية تحليل الاتجاه التاريخ، وذلك باستخدام طريقة نسبة النمو السنوية المركبة، وقد لوحظ أن الأعداد الاجمالية للطلاب الملتحقين قد شهدت تناقصا خلال الفترة المرجعية (</span>2023<span dir="rtl">-</span>2025<span dir="rtl">).</span></h1>
<h1 id="وتعكس-هذه-التقديرات-واقع-التحديات-الديموغرافية-والتحولات-في-سوق-العمل-وهذا-التنبؤ-ضروري-كأداة-تخطيطية-حيوية-لضمان-كفاءة-استخدام-الموارد-وتصميم-خطط-استقطاب-فعالة-على-المستوى-المحلي-والدولي-تستهدف-معالجة-التناقص-المسجل." class="عنوان-جدول-المحتويات"><span dir="rtl">وتعكس هذه التقديرات واقع التحديات الديموغرافية والتحولات في سوق العمل، وهذا التنبؤ ضروري كأداة تخطيطية حيوية لضمان كفاءة استخدام الموارد وتصميم خطط استقطاب فعالة على المستوى المحلي والدولي تستهدف معالجة التناقص المسجل.</span></h1>
<p><span dir="rtl">لكن لابد من الإشارة إلى ملاحظة تمثل خصوصية لكلية الشريعة وأقسامها الأكاديمية ولها علاقة بالطلبة المقبولين في البرنامج العادي والدولي وهي: يتبنى القسم استراتيجية فاعلة ومستدامة لاستقطاب الطلبة الوافدين، ترتكز بشكل أساسي على تفعيل مذكرات التفاهم واتفاقيات التعاون الدولي التي تربط كلية الشريعة بمؤسسات تعليمية ودول عدة لا سيما دول شرق آسيا.</span> <strong><a href="https://yarmoukuniversity2014-my.sharepoint.com/:b:/g/personal/sharia_quality_yu_edu_jo/IQBpbxQMR7BSSpr8QFxDkio_AUhpphk_A7nPe6uPi-LqisE?e=vxQVIs"><span dir="rtl">مذكرة تفاهم</span> 1</a><span dir="rtl">،</span> <a href="https://yarmoukuniversity2014-my.sharepoint.com/:i:/g/personal/sharia_quality_yu_edu_jo/EQr386ddxUdMgOrWliNM9TcBBfiwxoJDvJANsoJcdOot3Q?e=tDwS51"><span dir="rtl">مذكرة تفاهم</span> 2</a><span dir="rtl">.</span></strong></p>
<p><span dir="rtl">وقد أشارت البيانات السابقة إلى انخفاض أعداد الطلبة على البرنامج الدولي، إلا أن ذلك لا يعد مؤشرا على تراجع القدرة الاستقطابية؛ بل هو نتيجة مباشرة لسياسة الكلية في تقديم تسهيلات نوعية لهؤلاء الطلبة بموجب الاتفاقيات المبرمة، حيث يتم معاملتهم معاملة "البرنامج العادي" من حيث الرسوم. والجدول التالي يبين ذلك:</span></p>
<h1 id="وبالنظر-إلى-الأرقام-الفعلية-المرفقة-بالإحصائية-الصادرة-عن-القبول-والتسجيل-نجح-القسم-في-استقطاب-269-طالبا-وطالبة-عام-2023م-و246-طالبا-وطالبة-عام-2024م-و171-طالبا-وطالبة-عام-2025-من-غير-الأردنيين-مما-يعزز-من-مكانة-البرنامج-في-معايير-الاعتماد-الوطني-ويؤكد-قدرته-التنافسية-في-استقطاب-الجنسيات-المتعددة-وخلق-بيئة-تعليمية-متنوعة-ثقافيا-متجاوزا-بذلك-المفهوم-الضيق-للمسميات-البرامجية-إلى-قياس-الأثر-الاستقطابي-الفعلي.-وفيما-يلي-الجدول-الذي-يوضح-ما-سبق." class="عنوان-جدول-المحتويات"><span dir="rtl">وبالنظر إلى الأرقام الفعلية المرفقة بالإحصائية الصادرة عن القبول والتسجيل، نجح القسم في استقطاب:</span> 269 <span dir="rtl">طالبا وطالبة عام</span> 2023<span dir="rtl">م، و</span>246 <span dir="rtl">طالبا وطالبة عام</span> 2024<span dir="rtl">م، و</span>171 <span dir="rtl">طالبا وطالبة عام</span> 2025 <span dir="rtl">من غير الأردنيين، مما يعزز من مكانة البرنامج في معايير الاعتماد الوطني، ويؤكد قدرته التنافسية في استقطاب الجنسيات المتعددة وخلق بيئة تعليمية متنوعة ثقافيا، متجاوزا بذلك المفهوم الضيق للمسميات البرامجية إلى قياس الأثر الاستقطابي الفعلي. وفيما يلي الجدول الذي يوضح ما سبق.</span></h1>
<p><strong><span dir="rtl">الجدول رقم (</span>0<span dir="rtl">-</span>2<span dir="rtl">)</span></strong></p>
<h1 id="أعداد-الطلبة-الملتحقين-بالبرنامج-على-النظام-التنافسي" class="عنوان-جدول-المحتويات"><strong><span dir="rtl">أعداد الطلبة الملتحقين بالبرنامج على النظام التنافسي</span></strong></h1>
<table>
<colgroup>
<col style="width: 8%">
<col style="width: 8%">
<col style="width: 12%">
<col style="width: 8%">
<col style="width: 12%">
<col style="width: 8%">
<col style="width: 8%">
<col style="width: 12%">
<col style="width: 18%">
</colgroup>
<tbody>
<tr class="odd">
<td><span dir="rtl"></span></td>
<td><span dir="rtl"></span></td>
<td><strong><span dir="rtl">تنافسي\\</span>2025</strong></td>
<td><span dir="rtl"></span></td>
<td><strong><span dir="rtl">تنافسي\\</span>2024</strong></td>
<td><span dir="rtl"></span></td>
<td><span dir="rtl"></span></td>
<td><strong><span dir="rtl">تنافسي\\</span>2023</strong></td>
<td><span dir="rtl"></span></td>
</tr>
<tr class="even">
<td><strong><span dir="rtl">الاردنيين</span></strong></td>
<td><strong><span dir="rtl">غير الاردنيين</span></strong></td>
<td><strong><mark><span dir="rtl">المجموع</span></mark></strong></td>
<td><strong><span dir="rtl">الاردنيين</span></strong></td>
<td><strong><span dir="rtl">غير الاردنيين</span></strong></td>
<td><strong><mark><span dir="rtl">المجموع</span></mark></strong></td>
<td><strong><span dir="rtl">الأردنيين</span></strong></td>
<td><strong><span dir="rtl">غير الاردنيين</span></strong></td>
<td><strong><mark><span dir="rtl">المجموع</span></mark></strong></td>
</tr>
<tr class="odd">
<td>572</td>
<td>153</td>
<td><strong><mark>725</mark></strong></td>
<td>612</td>
<td>246</td>
<td><strong><mark>858</mark></strong></td>
<td>665</td>
<td>269</td>
<td><strong><mark>934</mark></strong></td>
</tr>
</tbody>
</table>
<p><strong><span dir="rtl">الشكل رقم (</span>0<span dir="rtl">-</span>2<span dir="rtl">)</span></strong></p>
<h1 id="أعداد-الطلبة-الملتحقين-بالبرنامج-على-النظام-التنافسي-1" class="عنوان-جدول-المحتويات"><strong><span dir="rtl">أعداد الطلبة الملتحقين بالبرنامج على النظام التنافسي</span></strong></h1>
<h1 id="section-5" class="عنوان-جدول-المحتويات"></h1>





<h1 id="مرفق-إحصائية-المقبولين-في-البرنامج-دائرة-القبول-والتسجيل" class="عنوان-جدول-المحتويات"><strong><span dir="rtl">مرفق إحصائية المقبولين في البرنامج\\ دائرة القبول والتسجيل</span></strong></h1>

<h1 id="منهجية-التعامل-مع-متوسط-عدد-الطلاب-في-الشعب-الدراسية" class="عنوان-جدول-المحتويات"><strong><span dir="rtl">منهجية التعامل مع متوسط عدد الطلاب في الشعب الدراسية</span></strong></h1>
<p><span dir="rtl"><strong>أولاً:</strong> بخصوص بيانات (</span>2025<span dir="rtl">) المتوفر منها في وقت إعداد التقييم الذاتي هي جدول الفصل الدراسي الأول فقط، حيث بلغ عدد شعب الفصل الأول (</span>37<span dir="rtl">) شعبة، عدد الطلاب الكلي المسجلين بهذه الشعب (</span>1745<span dir="rtl">) طالبا.</span></p>
<h1 id="ثانيا-منهجية-احتساب-وتفصيل-متوسط-عدد-الطلاب-في-الشعب-الدراسية-اعتمد-على-المتوسط-الإجمالي-الفعلي-المستخرج-من-قسمة-العدد-الكلي-للطلاب-على-العدد-الكلي-للشعب" class="عنوان-جدول-المحتويات"><span dir="rtl"><strong>ثانياً:</strong> منهجية احتساب وتفصيل متوسط عدد الطلاب في الشعب الدراسية اعتمد على المتوسط الإجمالي الفعلي المستخرج من قسمة العدد الكلي للطلاب على العدد الكلي للشعب</span></h1>
<h1 id="اما-بالنسبة-للتفصيل-النوعي-بتقسيم-المتوسط-الإجمالي-المحتسب-لكل-عام-على-فئتي-الذكور-والاناث-فاعتمد-على-استخدام-نسبة-التوزيع-الفعلي-للطلاب-الملتحقين-في-ذلك-العام-مع-افتراض-أن-هذه-النسبة-تنطبق-على-توزيع-العدد-داخل-كل-شعبة." class="عنوان-جدول-المحتويات"><span dir="rtl">اما بالنسبة للتفصيل النوعي بتقسيم المتوسط الإجمالي المحتسب لكل عام على فئتي الذكور والاناث فاعتمد على استخدام نسبة التوزيع الفعلي للطلاب الملتحقين في ذلك العام، مع افتراض أن هذه النسبة تنطبق على توزيع العدد داخل كل شعبة.</span> </h1>
<h1 id="ثالثا-بالنسبة-لتقدير-المتوسطات-المستقبلية-افترضنا-ثبات-المتوسط-عند-47-طالبا-في-الشعبة-تقريبا-لعام-2026-و-2027-وسنستخدم-نسبة-التوزيع-لعام-2025-للتوزيع-النوعي-المستقبلي." class="عنوان-جدول-المحتويات"><span dir="rtl"><strong>ثالثا:</strong> بالنسبة لتقدير المتوسطات المستقبلية افترضنا ثبات المتوسط عند</span> <strong>47 <span dir="rtl">طالبا </span></strong><span dir="rtl">في الشعبة تقريباً لعام (</span>2026<span dir="rtl">) و (</span>2027<span dir="rtl">) وسنستخدم نسبة التوزيع لعام (</span>2025<span dir="rtl">) للتوزيع النوعي المستقبلي.</span></h1>
<p><span dir="rtl"><strong>رابعا:</strong> يشير متوسط عدد الطلاب في الشعب الدراسية إلى كفاءة عالية في استغلال الكوادر الأكاديمية والمساحات الصفية، وجودة البيئة التعليمة، كما أن المتوسط كان مستقر تقريبا وهذا الاستقرار على الرغم من انخفاض العدد الكلي للطلاب يشير إلى أن القسم اتخذ إجراءات إدارية لتقليل عدد الشعب المطروحة للحفاظ على مستوى معين من الكفاءة.</span></p>
<p><span dir="rtl">كما أن التوقعات المستقبلية تؤكد التزام القسم بالحفاظ على كفاءة استخدام الموارد وإدارة انكماش اعداد الطلاب عن طريق تخفيض عدد الشعب الدراسية بدلا من السماح بانخفاض حاد في حجم الشعبة.</span></p>
<p><span dir="rtl">كما نلاحظ سيطرة الاناث على التوزيع، فالنسبة الأكبر من الطلاب داخل الشعبة هي من الاناث مما يؤكد أن التركيبة النوعية للبرنامج تميل بشكل واضح نحو الاناث، وهذا يتناسب مع تفصيلات العدد الكلي للمقبولين في البرنامج حيث ان عدد الاناث أكبر من عدد الذكور، وهذه الملاحظة على تستدعي ضرورة وضع استراتيجيات من قبل القسم لاستقطاب الذكور لمعالجة اختلاف نسبة توزيع الذكور عن الاناث.</span></p>
<h1 id="منهجية-التعامل-مع-نسبة-عدد-الطلاب-للهيئة-التعلمية" class="عنوان-جدول-المحتويات"><strong><span dir="rtl">منهجية التعامل مع نسبة عدد الطلاب للهيئة التعلمية</span></strong></h1>
<h1 id="أولا-منهجية-احتساب-وتفصيل-نسبة-عدد-الطلاب-للهيئة-التعلمية-اعتمد-على-المتوسط-الإجمالي-المستخرج-من-قسمة-عدد-الطلبة-المقبولين-في-البرنامج-في-كل-عام-على-العدد-الإجمالي-للهيئة-التدريسية." class="عنوان-جدول-المحتويات"><span dir="rtl"><strong>أولاً:</strong> منهجية احتساب وتفصيل نسبة عدد الطلاب للهيئة التعلمية اعتمد على المتوسط الإجمالي المستخرج من قسمة عدد الطلبة المقبولين في البرنامج في كل عام على العدد الإجمالي للهيئة التدريسية.</span></h1>
<h1 id="ثانيا-بخصوص-أعداد-الهيئة-التعلمية-شهدت-أعداد-أعضاء-الهيئة-التعليمية-في-القسم-تغيرا-طفيفا-عبر-الأعوام-الثلاثة-الماضية-نتيجة-عوامل-تنظيمية-وأكاديمية-تمثلت-في-التقاعد-والاستقالة-وانتهاء-العقود-إضافة-إلى-الإجازات-العلمية-والتعيينات-الجديدة.-وقد-جاءت-الأعداد-على-النحو-الآتي" class="عنوان-جدول-المحتويات"><span dir="rtl"><strong>ثانيا:</strong> بخصوص أعداد الهيئة التعلمية: شهدت أعداد أعضاء الهيئة التعليمية في القسم تغيراً طفيفاً عبر الأعوام الثلاثة الماضية نتيجة عوامل تنظيمية وأكاديمية، تمثلت في التقاعد، والاستقالة، وانتهاء العقود، إضافة إلى الإجازات العلمية والتعيينات الجديدة. وقد جاءت الأعداد على النحو الآتي:</span></h1>
<ul>
<li><p><span dir="rtl">عام</span> 2023<span dir="rtl">: بلغ عدد أعضاء الهيئة التعليمية (</span>17<span dir="rtl">) عضواً.</span></p></li>
<li><p><span dir="rtl">عام</span> 2024<span dir="rtl">: انخفض العدد إلى (</span>14<span dir="rtl">) عضواً بسبب تقاعد أحد أعضاء الهيئة، وانتهاء عقد عضو، واستقالة عضو آخر.</span></p></li>
<li><p><span dir="rtl">عام</span> 2025<span dir="rtl">: بلغ العدد (</span>13<span dir="rtl">) عضواً نتيجة تقاعد أحد أعضاء الهيئة، وإجازة تفرغ علمي لعضوين، مقابل تعيين عضوين جديدين.</span></p></li>
</ul>
<p><span dir="rtl">وبناءً على ذلك، تم اعتماد عدد مستقبلي تقديري يبلغ (</span>15<span dir="rtl">) عضواً، باحتساب العدد الفعلي في عام</span> 2025 <span dir="rtl">وعودة عضوي الهيئة من إجازة التفرغ العلمي.</span></p>
<h1 id="ثالثا-شهدت-نسبة-عدد-الطلاب-للهيئة-التعليمية-ارتفاعا-غير-مرغوب-فيه-في-2024-وصلت-إلى-60.7-بسبب-نقص-الكادر-الأكاديمي-تقاعد-واستقالة.-لمعالجة-هذا-التحدي-وضع-القسم-خطة-استراتيجية-لخفض-النسبة-بشكل-حاد-ومستدام-حيث-من-المتوقع-أن-تصل-إلى-38.3-في-عام-2027-وذلك-بفضل-القرار-الإداري-لتعزيز-الكادر-من-خلال-تعيين-عضوين-وعودة-عضوين-تدريس-مما-يؤكد-التزام-القسم-بتحسين-جودة-التفاعل-الأكاديمي-والالتزام-بمعايير-الاعتماد." class="عنوان-جدول-المحتويات"><span dir="rtl"><strong>ثالثا:</strong> شهدت نسبة عدد الطلاب للهيئة التعليمية ارتفاعاً غير مرغوب فيه في</span> 2024 <span dir="rtl">(وصلت إلى</span> 60.7<span dir="rtl">) بسبب نقص الكادر الأكاديمي (تقاعد واستقالة). لمعالجة هذا التحدي، وضع القسم خطة استراتيجية لخفض النسبة بشكل حاد ومستدام، حيث من المتوقع أن تصل إلى</span> 38.3 <span dir="rtl">في عام</span> 2027<span dir="rtl">، وذلك بفضل القرار الإداري لتعزيز الكادر (من خلال: تعيين عضوين وعودة عضوين تدريس)، مما يؤكد التزام القسم بتحسين جودة التفاعل الأكاديمي والالتزام بمعايير الاعتماد.</span></h1></td>
</tr>
<tr class="even">
<td><span dir="rtl"></span></td>
</tr>
</tbody>
</table>
<p><span dir="rtl">* يتم إدراج جدول منفصل للمقرر الرئيس ولكل فرع من فروع البرنامج</span></p>
<p><strong>2.11.1 <span dir="rtl">تطور أعداد خريجي البرنامج</span></strong></p>
<p><strong><span dir="rtl">الجدول رقم (</span>0<span dir="rtl">-</span>3<span dir="rtl">)</span></strong></p>
<h1 class="عنوان-جدول-المحتويات" id="تطور-أعداد-خريجي-البرنامج"><strong><span dir="rtl">تطور أعداد خريجي البرنامج</span></strong></h1>
<table style="width:100%;">
<colgroup>
<col style="width: 40%">
<col style="width: 18%">
<col style="width: 1%">
<col style="width: 17%">
<col style="width: 1%">
<col style="width: 21%">
</colgroup>
<tbody>
<tr class="odd">
<td><strong><span dir="rtl">الخريجون</span></strong></td>
<td><p><strong><span dir="rtl">قبل ثلاثة أعوام</span></strong></p>
<h1 id="section-6" class="عنوان-جدول-المحتويات"><strong>(2022)</strong></h1></td>
<td colspan="2"><p><strong><span dir="rtl">قبل عامين</span></strong></p>
<h1 id="section-7" class="عنوان-جدول-المحتويات"><strong>(2023)</strong></h1></td>
<td colspan="2"><p><strong><span dir="rtl">العام الماضي</span></strong></p>
<h1 id="section-8" class="عنوان-جدول-المحتويات"><strong>(2024)</strong></h1></td>
</tr>
<tr class="even">
<td colspan="6"><strong><span dir="rtl">أعداد الخريجين</span></strong></td>
</tr>
<tr class="odd">
<td><strong><span dir="rtl">بكالوريوس\\ اقتصاد ومصارف إسلامية</span></strong></td>
<td colspan="2">90</td>
<td colspan="2">186</td>
<td>250</td>
</tr>
<tr class="even">
<td><strong><mark><span dir="rtl">المجموع</span></mark></strong></td>
<td colspan="2"><strong><mark>90</mark></strong></td>
<td colspan="2"><strong><mark>186</mark></strong></td>
<td><strong><mark>250</mark></strong></td>
</tr>
<tr class="odd">
<td colspan="6"><strong><span dir="rtl">توظيف الخريجين</span></strong></td>
</tr>
<tr class="even">
<td><strong><span dir="rtl">عدد الموظفين من خريجي البرنامج</span></strong></td>
<td colspan="2"><span dir="rtl">غير متوفر</span></td>
<td colspan="2"><span dir="rtl">غير متوفر</span></td>
<td><span dir="rtl">غير متوفر</span></td>
</tr>
<tr class="odd">
<td><strong><span dir="rtl">نسبة الموظفين إلى إجمالي الخريجين</span></strong></td>
<td colspan="2">0%</td>
<td colspan="2">0%</td>
<td>0%</td>
</tr>
</tbody>
</table>
<h1 class="عنوان-جدول-المحتويات" id="مرفق-إحصائية-الخريجين-دائرة-القبول-والتسجيل"><strong><a href="https://yarmoukuniversity2014-my.sharepoint.com/:i:/g/personal/sharia_quality_yu_edu_jo/IQAi6NTiavZNSYPyM-lAJpveAf_Uf75QOKVl12Zr1ESXYTA?e=ncNx39"><span dir="rtl">مرفق إحصائية الخريجين\\ دائرة القبول والتسجيل</span></a></strong> </h1>
<p><strong><span dir="rtl">التعليق على بيانات</span></strong></p>
<p><span dir="rtl"><strong>أولاً:</strong> يعد معدل توظيف الخريجين مؤشرا حيوياً لقياس مدى تحقيق البرنامج لأهدافه التعليمية، ومدى تلبية مخرجاته لاحتياجات سوق العمل، وأظهرت البيانات الحالية أن مؤشر التوظيف (عدد الموظفين ونسبتهم) غير متوفرة لجميع الدفعات المدرجة (</span>2022<span dir="rtl">-</span>2024<span dir="rtl">) بسبب عدم وجود آلية رسمية ومنتظمة لمسح ومتابعة الخريجين في الماضي، وتم ادراج نسبة صفر بالمئة (</span>0<span dir="rtl">%) في الجدول وذلك لغرض الإشارة إلى الفجوة في البيانات وليس لتمثيل معدل التوظيف الفعلي للخريجين.</span></p>
<p><span dir="rtl"><strong>ثانياً:</strong> إدراكا لأهمية تحديد عدد الخريجين فسيعمد البرنامج إلى اتخاذ إجراءات تصحيحية تتمثل بإيجاد آلية تساعد البرنامج في توفير بيانات دقيقة بشأن التوظيف.</span></p>
<p><strong>3.11.1 <span dir="rtl">معدل الطلبة الخريجين</span></strong></p>
<p><strong><span dir="rtl">الجدول رقم (</span>0<span dir="rtl">-</span>4<span dir="rtl">)</span></strong></p>
<h1 class="عنوان-جدول-المحتويات" id="معدل-الطلبة-الخريجين-للبرنامج"><strong><span dir="rtl">معدل الطلبة الخريجين للبرنامج</span></strong></h1>
<table style="width:100%;">
<colgroup>
<col style="width: 25%">
<col style="width: 9%">
<col style="width: 16%">
<col style="width: 16%">
<col style="width: 16%">
<col style="width: 16%">
</colgroup>
<tbody>
<tr class="odd">
<td colspan="2" rowspan="2"><span dir="rtl"></span></td>
<td colspan="4"><strong><span dir="rtl">عام التخرج</span></strong></td>
</tr>
<tr class="even">
<td><p><strong><span dir="rtl">قبل ثلاثة أعوام</span></strong></p>
<h1 id="section-9" class="عنوان-جدول-المحتويات"><strong>(2022)</strong></h1></td>
<td><p><strong><span dir="rtl">قبل عامين</span></strong></p>
<h1 id="section-10" class="عنوان-جدول-المحتويات"><strong>(2023)</strong></h1></td>
<td><p><strong><span dir="rtl">العام الماضي</span></strong></p>
<h1 id="section-11" class="عنوان-جدول-المحتويات"><strong>(2024)</strong></h1></td>
<td><p><strong><span dir="rtl">العام الحالي</span></strong></p>
<h1 id="section-12" class="عنوان-جدول-المحتويات"><strong>(2025)</strong></h1></td>
</tr>
<tr class="odd">
<td rowspan="3"><strong><span dir="rtl">عدد طلاب الدفعة الذين بدأوا البرنامج</span></strong></td>
<td><strong><span dir="rtl">الطلاب</span></strong></td>
<td>414</td>
<td>377</td>
<td>368</td>
<td>313</td>
</tr>
<tr class="even">
<td><strong><span dir="rtl">الطالبات</span></strong></td>
<td>580</td>
<td>540</td>
<td>482</td>
<td>412</td>
</tr>
<tr class="odd">
<td><strong><span dir="rtl">الاجمالي</span></strong></td>
<td><strong>994</strong></td>
<td><strong>917</strong></td>
<td><strong>850</strong></td>
<td><strong>725</strong></td>
</tr>
<tr class="even">
<td rowspan="3"><strong><span dir="rtl">عدد طلاب الدفعة الذين تخرجوا من البرنامج</span></strong></td>
<td><strong><span dir="rtl">الطلاب</span></strong></td>
<td>25</td>
<td>52</td>
<td>92</td>
<td><span dir="rtl">---</span></td>
</tr>
<tr class="odd">
<td><strong><span dir="rtl">الطالبات</span></strong></td>
<td>65</td>
<td>134</td>
<td>158</td>
<td><span dir="rtl">---</span></td>
</tr>
<tr class="even">
<td><strong><span dir="rtl">الاجمالي</span></strong></td>
<td><strong>90</strong></td>
<td><strong>186</strong></td>
<td><strong>250</strong></td>
<td><strong><span dir="rtl">---</span></strong></td>
</tr>
<tr class="odd">
<td rowspan="3"><strong><span dir="rtl">معدل التخرج</span></strong></td>
<td><strong><span dir="rtl">الطلاب</span></strong></td>
<td>6.04</td>
<td>13.79</td>
<td>25.00</td>
<td><span dir="rtl">---</span></td>
</tr>
<tr class="even">
<td><strong><span dir="rtl">الطالبات</span></strong></td>
<td>11.21</td>
<td>24.81</td>
<td>32.78</td>
<td><span dir="rtl">---</span></td>
</tr>
<tr class="odd">
<td><strong><span dir="rtl">الاجمالي</span></strong></td>
<td><strong>9.05</strong></td>
<td><strong>20.28</strong></td>
<td><strong>29.41</strong></td>
<td><strong><span dir="rtl">---</span></strong></td>
</tr>
<tr class="even">
<td colspan="6"><p><strong><span dir="rtl">الشكل رقم (</span>0<span dir="rtl">-</span>4<span dir="rtl">)</span></strong></p>
<p><strong><span dir="rtl">معدل الطلبة الخريجين للبرنامج</span></strong></p></td>
</tr>
<tr class="odd">
<td colspan="6"><h1 id="مرفق-إحصائية-المقبولين-في-البرنامج-دائرة-القبول-والتسجيل-1" class="عنوان-جدول-المحتويات"><strong><span dir="rtl">مرفق إحصائية المقبولين في البرنامج\\ دائرة القبول والتسجيل</span></strong></h1>
<h1 id="مرفق-إحصائية-الخريجين-دائرة-القبول-والتسجيل-1" class="عنوان-جدول-المحتويات"><a href="https://yarmoukuniversity2014-my.sharepoint.com/:i:/g/personal/sharia_quality_yu_edu_jo/IQAi6NTiavZNSYPyM-lAJpveAf_Uf75QOKVl12Zr1ESXYTA?e=ncNx39"><strong><span dir="rtl">مرفق إحصائية الخريجين\\ دائرة القبول والتسجيل</span></strong></a> </h1>
<p><strong><span dir="rtl">التعليق على البيانات:</span></strong></p>
<p><span dir="rtl"><strong>أولا:</strong> فيما يتعلق بالإحصائيات الخاصة بالعام الحالي (</span>2025<span dir="rtl">)، فهي غير متوفرة حتى تاريخه، إذ أعدت هذه الإحصائيات قبل تخرج أي طالب من طلبة دفعة</span> 2025 <span dir="rtl">من البرنامج</span></p>
<p><span dir="rtl"><strong>ثانيا:</strong> تظهر البيانات الخاصة بمعدل تخرج الدفع اتجاها إيجابيا ومتسارعا على مدار الأعوام الثلاثة الماضية، حيث ارتفع المعدل الكلي من (</span>9.05<span dir="rtl">) لدفعة عام</span> 2022 <span dir="rtl">ليصل إلى (</span>29.41<span dir="rtl">) لدفعة عام</span> 2024<span dir="rtl">، ويمثل هذا الارتفاع قفزة نوعية تعكس تحسنا ملحوظا في قدرة البرنامج على الاحتفاظ بالطلاب واستكمالهم لمتطلبات التخرج بنجاح، مما قد يشير إلى فعالية الاستراتيجيات الأكاديمية وخدمات الدعم الطلابي المطبقة مؤخرا.</span></p>
<p><span dir="rtl"><strong>ثالثا:</strong> بالنسبة للمقارنة بين معدلات تخرج الطلاب والطالبات، فعلى الرغم من التحسن العام لكن يظهر معدل تخرج الطالبات تفوقا واضحا ومستمرا على معدل تخرج الطلاب في جميع الأعوام المرصودة، وهذا التباين يستدعي تحديد العوامل التي قد تؤثر سلبا على أداء واستكمال الطلاب الذكور للبرنامج. ونقترح تدخلات مستهدفة لدعم هذه الفئة ورفع معدل تخرجها ليقترب من المستوى المحقق للطالبات.</span></p></td>
</tr>
</tbody>
</table>
<p>1.11.1 <span dir="rtl">أعداد هيئة التدريس</span></p>
<h1 class="عنوان-جدول-المحتويات" id="الجدول-رقم-0-5-أعداد-هيئة-التدريس"><strong><span dir="rtl">الجدول رقم (</span>0<span dir="rtl">-</span>5<span dir="rtl">) أعداد هيئة التدريس</span></strong></h1>
<table style="width:100%;">
<colgroup>
<col style="width: 18%">
<col style="width: 0%">
<col style="width: 13%">
<col style="width: 7%">
<col style="width: 7%">
<col style="width: 7%">
<col style="width: 7%">
<col style="width: 7%">
<col style="width: 7%">
<col style="width: 7%">
<col style="width: 7%">
<col style="width: 7%">
</colgroup>
<thead>
<tr class="header">
<th colspan="2" rowspan="2"><span dir="rtl"></span></th>
<th rowspan="2"><strong><span dir="rtl">هيئة التدريس</span></strong></th>
<th colspan="3"><strong><span dir="rtl">أردني</span></strong></th>
<th colspan="3"><strong><span dir="rtl">غير أردني</span></strong></th>
<th colspan="3"><p><strong><span dir="rtl">متوسط عبء التدريس</span></strong></p>
<p><span dir="rtl"><strong>لإجمالي هيئة التدريس</strong></span></p></th>
</tr>
<tr class="odd">
<th><strong><span dir="rtl">ذكور</span></strong></th>
<th><strong><span dir="rtl">إناث</span></strong></th>
<th><strong><span dir="rtl">إجمالي</span></strong></th>
<th><strong><span dir="rtl">ذكور</span></strong></th>
<th><strong><span dir="rtl">إناث</span></strong></th>
<th><strong><span dir="rtl">إجمالي</span></strong></th>
<th><strong><span dir="rtl">ذكور</span></strong></th>
<th><strong><span dir="rtl">إناث</span></strong></th>
<th><strong><span dir="rtl">إجمالي</span></strong></th>
</tr>
</thead>
<tbody>
<tr class="odd">
<td rowspan="5"><strong><span dir="rtl">أعضاء هيئة التدريس</span></strong></td>
<td colspan="2"><strong><span dir="rtl">أستاذ</span></strong></td>
<td>8</td>
<td>1</td>
<td>9</td>
<td><span dir="rtl">---</span></td>
<td><span dir="rtl">---</span></td>
<td><span dir="rtl">---</span></td>
<td>9</td>
<td>9</td>
<td><strong>18</strong></td>
</tr>
<tr class="even">
<td colspan="2"><strong><span dir="rtl">أستاذ مشارك</span></strong></td>
<td>2</td>
<td>1</td>
<td>3</td>
<td><span dir="rtl">---</span></td>
<td><span dir="rtl">---</span></td>
<td><span dir="rtl">---</span></td>
<td>12</td>
<td>12</td>
<td><strong>24</strong></td>
</tr>
<tr class="odd">
<td colspan="2"><strong><span dir="rtl">أستاذ مساعد</span></strong></td>
<td><span dir="rtl">---</span></td>
<td><span dir="rtl">---</span></td>
<td><span dir="rtl">---</span></td>
<td><span dir="rtl">---</span></td>
<td><span dir="rtl">---</span></td>
<td><span dir="rtl">---</span></td>
<td><span dir="rtl">---</span></td>
<td><span dir="rtl">---</span></td>
<td><strong><span dir="rtl">---</span></strong></td>
</tr>
<tr class="even">
<td colspan="2"><strong><span dir="rtl">محاضر متفرغ</span></strong></td>
<td><span dir="rtl">---</span></td>
<td>2</td>
<td>2</td>
<td><span dir="rtl">---</span></td>
<td><span dir="rtl">---</span></td>
<td><span dir="rtl">---</span></td>
<td><span dir="rtl">---</span></td>
<td>12</td>
<td><strong>12</strong></td>
</tr>
<tr class="odd">
<td colspan="2"><strong><span dir="rtl">الإجمالي</span></strong></td>
<td><strong>10</strong></td>
<td><strong>4</strong></td>
<td><strong>14</strong></td>
<td><strong><span dir="rtl">---</span></strong></td>
<td><strong><span dir="rtl">---</span></strong></td>
<td><strong><span dir="rtl">---</span></strong></td>
<td><strong>21</strong></td>
<td><strong>33</strong></td>
<td><strong>54</strong></td>
</tr>
<tr class="even">
<td rowspan="4"><strong><span dir="rtl">أعضاء هيئة التدريس من غير حملة الدكتوراه</span></strong></td>
<td colspan="2"><strong><span dir="rtl">محاضر</span></strong></td>
<td><span dir="rtl">---</span></td>
<td><span dir="rtl">---</span></td>
<td><span dir="rtl">---</span></td>
<td><span dir="rtl">---</span></td>
<td><span dir="rtl">---</span></td>
<td><span dir="rtl">---</span></td>
<td><span dir="rtl">---</span></td>
<td><span dir="rtl">---</span></td>
<td><strong><span dir="rtl">---</span></strong></td>
</tr>
<tr class="odd">
<td colspan="2"><strong><span dir="rtl">معيد</span></strong></td>
<td><span dir="rtl">---</span></td>
<td><span dir="rtl">---</span></td>
<td><span dir="rtl">---</span></td>
<td><span dir="rtl">---</span></td>
<td><span dir="rtl">---</span></td>
<td><span dir="rtl">---</span></td>
<td><span dir="rtl">---</span></td>
<td><span dir="rtl">---</span></td>
<td><strong><span dir="rtl">---</span></strong></td>
</tr>
<tr class="even">
<td colspan="2"><strong><span dir="rtl">مدرس</span></strong></td>
<td><span dir="rtl">---</span></td>
<td>1</td>
<td>1</td>
<td><span dir="rtl">---</span></td>
<td><span dir="rtl">---</span></td>
<td><span dir="rtl">---</span></td>
<td><span dir="rtl">---</span></td>
<td>15</td>
<td><strong>15</strong></td>
</tr>
<tr class="odd">
<td colspan="2"><strong><span dir="rtl">الإجمالي</span></strong></td>
<td><strong><span dir="rtl">---</span></strong></td>
<td><strong>1</strong></td>
<td><strong>1 <span dir="rtl"></span></strong></td>
<td><strong><span dir="rtl">---</span></strong></td>
<td><strong><span dir="rtl">---</span></strong></td>
<td><strong><span dir="rtl">---</span></strong></td>
<td><strong><span dir="rtl">---</span></strong></td>
<td><strong>15</strong></td>
<td><strong>15</strong></td>
</tr>
</tbody>
</table>
<p><span dir="rtl"><strong>التعليق على البيانات:</strong> يظهر الجدول أن اجمالي عدد أعضاء هيئة التدريس الحاصلين على الدكتوراه، وغير الحاصلين عليها يعادل</span> 15 <span dir="rtl">عضوا، وتتركز جميعهم ضمن فئة الأردني، وتعد تركيبة هيئة التدريس قوية من حيث الرتب الاكاديمية، حيث أن ما يقارب نصف الهيئة بل أكثر يحملون رتبة أستاذ مشارك، وأستاذ. لكن هنالك تحد واضح في عدم وجود أعضاء هيئة تدريس من حملة الجنسيات غير الأردني، وهنالك تفاوت بين الجنسين، فأعداد هيئة التدريس الذكور أعلى من الإناث. <a href="https://yarmoukuniversity2014-my.sharepoint.com/:f:/g/personal/sharia_quality_yu_edu_jo/IgBpXJou912fS56cmE_DlSskAZRH5XEtVL7qm5ra4ca9YPU?e=wGwF9s"><strong>مرفق المقررات التي يدرسها عضو هيئة التدريس</strong></a>/ <a href="https://yarmoukuniversity2014-my.sharepoint.com/:f:/g/personal/sharia_quality_yu_edu_jo/IgBpXJou912fS56cmE_DlSskAZRH5XEtVL7qm5ra4ca9YPU?e=wGwF9s"><strong>مرفق العبء الدراسي الخاص بالقسم</strong></a>/ <a href="https://aqac.yu.edu.jo/index.php/en/2023-05-28-10-11-24"><strong>نماذج العبء التدريسي على موقع الجامعة</strong></a>/ <a href="https://sharia.yu.edu.jo/index.php/islamiceco-acad-ar"><strong>أعضاء الهيئة التدريسية على موقع الجامعة</strong></a></span></p>
<p><strong><span dir="rtl">تصنيف هيئة التدريس وفقاً (متفرغ / غير متفرغ)</span></strong></p>
<p><strong><span dir="rtl">الجدول رقم (</span>0<span dir="rtl">-</span>6<span dir="rtl">)</span></strong></p>
<h1 class="عنوان-جدول-المحتويات" id="تصنيف-أعضاء-هيئة-التدريس"><strong><span dir="rtl">تصنيف أعضاء هيئة التدريس</span></strong></h1>
<table>
<colgroup>
<col style="width: 28%">
<col style="width: 23%">
<col style="width: 22%">
<col style="width: 25%">
</colgroup>
<thead>
<tr class="header">
<th rowspan="3"><strong><span dir="rtl">هيئة التدريس</span></strong></th>
<th colspan="3"><span dir="rtl"></span></th>
</tr>
<tr class="odd">
<th rowspan="2"><strong><span dir="rtl">متفرغ</span></strong></th>
<th colspan="2"><strong><span dir="rtl">غير متفرغ</span></strong></th>
</tr>
<tr class="header">
<th><strong><span dir="rtl">العدد</span></strong></th>
<th><strong><span dir="rtl">ما يعادله بالدوام الكامل</span></strong></th>
</tr>
</thead>
<tbody>
<tr class="odd">
<td><strong><span dir="rtl">ذكور</span></strong></td>
<td>10</td>
<td><span dir="rtl">---</span></td>
<td><span dir="rtl">---</span></td>
</tr>
<tr class="even">
<td><strong><span dir="rtl">إناث</span></strong></td>
<td>5</td>
<td><span dir="rtl">---</span></td>
<td><span dir="rtl">---</span></td>
</tr>
<tr class="odd">
<td><strong><span dir="rtl">الإجمالي</span></strong></td>
<td>15</td>
<td><span dir="rtl">---</span></td>
<td><span dir="rtl">---</span></td>
</tr>
</tbody>
</table>
<h1 class="عنوان-جدول-المحتويات" id="مرفق-العبء-الدراسي"><a href="https://yarmoukuniversity2014-my.sharepoint.com/:f:/g/personal/sharia_quality_yu_edu_jo/IgBpXJou912fS56cmE_DlSskAZRH5XEtVL7qm5ra4ca9YPU?e=wGwF9s"><strong><span dir="rtl">مرفق العبء الدراسي</span></strong></a></h1>
<h1 class="عنوان-جدول-المحتويات" id="نماذج-العبء-التدريسي-على-موقع-الجامعة"><a href="https://aqac.yu.edu.jo/index.php/en/2023-05-28-10-11-24"><strong><span dir="rtl">نماذج العبء التدريسي على موقع الجامعة</span></strong></a></h1>
<h1 class="عنوان-جدول-المحتويات" id="أعضاء-الهيئة-التدريسية-على-موقع-الجامعة"><strong><span dir="rtl"><a href="https://sharia.yu.edu.jo/index.php/islamiceco-acad-ar">أعضاء الهيئة التدريسية على موقع الجامعة</a></span></strong> </h1>
<ol type="1">
<li><p><span dir="rtl">التقويم العام للبيانات الإحصائية للبرنامج التعليمي:</span></p></li>
</ol>
<p><span dir="rtl"><strong>المنهجية المتبعة في التحسين</strong></span></p>
<p><span dir="rtl">قام برنامج بكالوريوس الاقتصاد والمصارف الإسلامية بجمع البيانات والوثائق الخاصة بالبرنامج خلال الأعوام الخمس الماضية وتحليلها، إذ عمد إلى مقارنة البرنامج بمرجعيات محلية وإقليمية ودولية، وكذلك مقارنة أداء البرنامج بمعايير الجودة المعتمدة والتي تصدر عن هيئة اعتماد مؤسسات التعليم العالي، والتعديل عليها بشكل دوري، إضافة للتعاون مع الشركاء من الأطراف المعنية من أرباب العمل والمجتمع المحلي والخبراء على مستوى الأردن والعالم العربي، وعقد الشراكات لاستقطاب الطلبة الدوليين.</span></p>
<p>1<span dir="rtl">. تحليل البيانات الكمية للطلبة والخريجين وهيئة التدريس لقياس الأداء وتحديد الفجوات.</span></p>
<p>2<span dir="rtl">. اعتماد المقارنة بين القياس القبلي والبعدي للتحقق من الأثر.</span></p>
<p>3<span dir="rtl">. المراجعة المنتظمة والتدخلات المستهدفة ومراقبة النتائج.</span></p>
<ul>
<li><p><strong><span dir="rtl">الملخص</span></strong></p></li>
</ul>
<p><span dir="rtl">أظهرت نتائج التحليل وجود تحديات رئيسة تمثلت في: تناقص أعداد الطلبة مما استدعى وضع أهداف تخطيطية طموحة بنسبة نمو</span> 5<span dir="rtl">% لقلب اتجاه التناقص، كما وأظهرت النتائج ارتفاع نسبة الطلبة إلى الهيئة التدريسية في بعض السنوات، وضعف البيانات الخاصة بتوظيف الخريجين.</span></p>
<p><span dir="rtl">وفي المقابل كشفت البيانات عن تحسن ملحوظ في معدلات التخرج، مع تحدي التباين النوعي لصالح الطالبات، كما وتحسنت كفاءة التشغيل من خلال الحفاظ على ثبات متوسط أعداد الطلبة في الشعب الدراسية. كما وأن انخفاض الكادر الأكاديمي رفع نسبة عدد الطلاب للهيئة التدريسية، في بعض السنوات إلا أن خطة تعزيز الكادر تهدف لخفضها بحلول عام</span> 2027<span dir="rtl">.</span></p>
<p><span dir="rtl">وبناء عليه ركزت خطة التحسين على الاستدامة ورفع الكفاءة الأكاديمية، وتعزيز مخرجات البرنامج بما يتوافق مع متطلبات الاعتماد الوطني.</span></p>
<ul>
<li><p><strong><span dir="rtl">جوانب القوة:</span></strong></p></li>
</ul>
<blockquote>
<p><span dir="rtl">تتلخص جوانب قوة البرنامج في الجوانب الآتية:</span></p>
</blockquote>
<ol type="1">
<li><p><span dir="rtl">خطة دراسية متكاملة ومناهج دراسية قوية وشاملة ومتوافقة مع متطلبات سوق العمل.</span></p></li>
<li><p><span dir="rtl">المرافق جيدة ومجهزة بما يتناسب مع حاجات البرنامج.</span></p></li>
<li><p><span dir="rtl">قوة التركيبة الأكاديمية فهي متخصصة وذات خبرة بمجال التخصص وأكثر من نصفهم يحملون رتبة أستاذ أو أستاذ مشارك.</span></p></li>
<li><p><span dir="rtl">كفاءة التخطيط للموارد فمن الملاحظ استقرار متوسط عدد الطلاب في الشعب الدراسية.</span></p></li>
<li><p><span dir="rtl">تحسن معدلات التخرج.</span></p></li>
<li><p><span dir="rtl">وجود خطة مستقبلية واضحة لخفض نسبة الطلاب إلى أعداد التدريس.</span></p></li>
</ol>
<ul>
<li><p><strong><span dir="rtl">الجوانب التي تحتاج إلى تحسين</span></strong></p></li>
</ul>
<ol type="1">
<li><p><span dir="rtl">زيادة أعداد الطلبة الملتحقين فعليا بالبرنامج.</span></p></li>
<li><p><span dir="rtl">موازنة نسبة الطلبة إلى الهيئة التدريسية في عام</span> 2024 <span dir="rtl">بشكل يتوافق مع معايير الجودة.</span></p></li>
<li><p><span dir="rtl">وضع خطة لاستقطاب الطلبة الذكور مقارنة بالإناث.</span></p></li>
<li><p><span dir="rtl">محاولة رفع معدلات تخرج الطلبة الذكور على نحو يوازي معدلات تخرج الإناث.</span></p></li>
<li><p><span dir="rtl">دعم البرنامج الدولي والعمل على زيادة أعداده، مع العلم أن الطلبة الوافدين من شرق أسيا والذين يعاملون معاملة الطلبة الأردنيين من حيث الرسوم يدعموا نقطة البرنامج الدولي.</span></p></li>
<li><p><span dir="rtl">وضع خطة لتوثيق البيانات الخاصة بتوظيف الخريجين.</span></p></li>
<li><p><span dir="rtl">التدريب والتوظيف وتوسيع فرص اكتساب الخبرة العملية والتواصل.</span></p></li>
<li><p><span dir="rtl">التحديث على المناهج الدراسية بما يواكب المتطلبات المعاصرة.</span></p></li>
</ol>
<ul>
<li><p><strong><span dir="rtl">أولويات التحسين</span></strong></p></li>
</ul>
<ol type="1">
<li><p><span dir="rtl">تحسين الاستقطاب الطلابي المحلي والدولي.</span></p></li>
<li><p><span dir="rtl">خفض نسبة الطلاب للهيئة التدريسية.</span></p></li>
<li><p><span dir="rtl">دعم الطلاب الذكور سواء من حيث زيادة أعدادهم، ورفع معدلات تخرجهم.</span></p></li>
<li><p><span dir="rtl">بناء نظام تتبع وتوثيق لتوظيف الخريجين.</span></p></li>
</ol>
<ul>
<li><p><strong><span dir="rtl">أهداف خطة التحسين</span></strong></p></li>
</ul>
<ol type="1">
<li><p><span dir="rtl">رفع أعداد الطلبة الملتحقين بالبرنامج بنسبة نمو سنوي لا تقل عن</span> 5<span dir="rtl">%.</span></p></li>
<li><p><span dir="rtl">خفض نسبة الطلبة إلى الهيئة التدريسية.</span></p></li>
<li><p><span dir="rtl">تقليص الفجوة بين معدلات تخرج الذكور والإناث.</span></p></li>
<li><p><span dir="rtl">الإبقاء على متوسط عدد الطلاب في الشعب ثابتا تقريبا عند</span> 47<span dir="rtl">.</span></p></li>
</ol>
<ul>
<li><p><strong><span dir="rtl">البيانات والقياسات ونتائج المؤشرات القبلية.</span></strong></p></li>
</ul>
<p><span dir="rtl">أظهرت البيانات القبلية تباينا في أعداد الطلبة وتوزيع العبء التدريسي، مع الحاجة إلى ضبط بعض المؤشرات بما ينسجم مع معايير الاعتماد.</span></p>
<ul>
<li><p><strong><span dir="rtl">الاجراءات التي اتبعت في المنهجية (التحسين).</span></strong></p></li>
</ul>
<p><span dir="rtl">يتم تقييم برنامج بكالوريوس الاقتصاد والمصارف الإسلامية باتباع منهجية علمية واضحة، ابتداءً من توجيه الطلبة واستقطابهم للبرنامج، مرورًا بجميع الإجراءات المتبعة خلال سنوات الدراسة لإكساب الطالب التميز، وجعله قادرا على الانخراط في سوق العمل بنجاح. وبرنامج بكالوريوس الاقتصاد والمصارف الإسلاميةيقوم بتطبيق الإجراءات والسياسات المتبعة في جامعة اليرموك، من خلال تشكيل اللجان العلمية الأكاديمية منذ بداية كل عام دراسي، والتي تعمل كل منها لرفع سوية البرنامج من خلال الآتي:</span></p>
<ol type="1">
<li><p><span dir="rtl">التحديث المستمر للخطط الدراسية وخطط المقررات، والمحتوى التعليمي.</span></p></li>
<li><p><span dir="rtl">رفع سوية التدريس والتعلم، من خلال الابتكار والاستعانة بالتقنيات قدر المستطاع.</span></p></li>
<li><p><span dir="rtl">توضيح كيفية بناء الاختبارات وتقييمها لأعضاء هيئة التدريس وللطلبة على حدّ سواء.</span></p></li>
<li><p><span dir="rtl">صياغة الأسس العملية وتقييمها، مع مراعاة التخصصات العلمية لأعضاء هيئة التدريس للحصول على أفضل المخرجات.</span></p></li>
</ol>
<p><strong><span dir="rtl">البيانات ونتائج المؤشرات بعد التحسين.</span></strong></p>
<p><span dir="rtl">من خلال الاستبانات، والتعرف على ما وصل إليه البرنامج، قياسا مع البرامج الأخرى المشابهة داخل الجامعة مما يرتبط مع البرنامج ويتقاطع في الشراكات والمصالح، وأيضا المقارنات المعيارية مع شبيهات البرنامج من برامج أخرى في جامعات محلية ودولية.</span></p>
<ol type="1">
<li><p><span dir="rtl">تعزيز الكادر الأكاديمي لخفض نسبة الطلاب للهيئة.</span></p></li>
<li><p><span dir="rtl">إدارة كفاءة التشغيل من خلال اتخاذ إجراءات إدارية لتقليل عدد الشعب المطروحة للحفاظ على مستوى ثابت من الكفاءة.</span></p></li>
<li><p><span dir="rtl">الاستقطاب المستقبلي من خلال تحديد هدف نمو مستقبلي طموح بنسبة</span> 5<span dir="rtl">% للسنوات المستقبلية.</span></p></li>
</ol>
<ul>
<li><p><strong><span dir="rtl">البيانات ونتائج المؤشرات بعد التحسين.</span></strong></p></li>
</ul>
<p><span dir="rtl">أظهرت نتائج القياس البعدي تحسنا تدريجيا في بعض المؤشرات، خاصة المتعلقة بالاستقرار الأكاديمي وتوازن الموارد.</span></p>
<p><span dir="rtl">الجدول رقم (</span>0<span dir="rtl">-</span>7<span dir="rtl">)</span></p>
<p><span dir="rtl">نتائج المؤشرات بعد التحسين</span></p>
<table>
<colgroup>
<col style="width: 43%">
<col style="width: 56%">
</colgroup>
<tbody>
<tr class="odd">
<td><h1 id="المؤشر" class="عنوان-جدول-المحتويات"><strong><span dir="rtl">المؤشر</span></strong></h1></td>
<td><h1 id="النتيجة-المتوقعة-لعام-2027" class="عنوان-جدول-المحتويات"><strong><span dir="rtl">النتيجة المتوقعة لعام</span> 2027</strong></h1></td>
</tr>
<tr class="even">
<td><h1 id="العدد-الكلي-للطلاب-الملتحقين" class="عنوان-جدول-المحتويات"><span dir="rtl">العدد الكلي للطلاب الملتحقين</span></h1></td>
<td><h1 id="طالبا-تنبؤ-بانكماش-مستمر-بناء-على-الاتجاه-التاريخي" class="عنوان-جدول-المحتويات">575 <span dir="rtl">طالبا (تنبؤ بانكماش مستمر بناء على الاتجاه التاريخي)</span></h1></td>
</tr>
<tr class="odd">
<td><h1 id="نسبة-عدد-الطلاب-للهيئة-التدريسية-الإجمالي" class="عنوان-جدول-المحتويات"><span dir="rtl">نسبة عدد الطلاب للهيئة التدريسية (الإجمالي)</span></h1></td>
<td><h1 id="انخفاض-حاد-ومستدام" class="عنوان-جدول-المحتويات">38.3 (<span dir="rtl">انخفاض حاد ومستدام</span>)</h1></td>
</tr>
<tr class="even">
<td><h1 id="متوسط-عدد-الطلاب-في-الشعب-الدراسية-الإجمالي" class="عنوان-جدول-المحتويات"><span dir="rtl">متوسط عدد الطلاب في الشعب الدراسية (الإجمالي)</span></h1></td>
<td><h1 id="استقرار-مخطط" class="عنوان-جدول-المحتويات">47.0 (<span dir="rtl">استقرار مخطط</span>)</h1></td>
</tr>
<tr class="odd">
<td><h1 id="عدد-أعضاء-هيئة-التدريس" class="عنوان-جدول-المحتويات"><span dir="rtl">عدد أعضاء هيئة التدريس</span></h1></td>
<td><h1 id="عضوا-بناء-على-عودة-الأعضاء-من-الاجازة" class="عنوان-جدول-المحتويات">15 <span dir="rtl">عضوا (بناء على عودة الأعضاء من الاجازة)</span></h1></td>
</tr>
</tbody>
</table>
<ul>
<li><p><strong><span dir="rtl">النتائج والمقارنة بين القياسين (قبل التحسين، بعد التحسين).</span></strong></p></li>
</ul>
<p><span dir="rtl">تشير النتائج إلى تحسن نسبي في الأداء العام، مع بقاء بعض المؤشرات التي تتطلب استمرارية في خطط التحسين.</span></p>
<p><span dir="rtl">قبلياً: انخفاض أعداد الطلبة، وارتفاع العبء التدريسي، وضعف بيانات الخريجين.</span></p>
<p><span dir="rtl">بعدياً: تحسن الاستدامة العددية، وانخفاض العبء التدريسي، وتحسن في معدلات التخرج.</span></p>
<p><strong><span dir="rtl">أهم التوصيات والمقترحات.</span></strong></p>
<p><span dir="rtl">معالجة التباين النوعي من خلال وضع استراتيجيات مستهدفة لاستقطاب الذكور وتقديم دعم أكاديمي خاص لرفع معدل تخرجهم ليقترب من مستوى الطالبات، واعتماد خطة استقطاب متعددة المسارات محليا ودوليا، وكذلك التوثيق الوظيفي من خلال البدء الفوري في جمع وتوثيق بيانات توظيف الخريجين ونسبتهم لأغراض الاعتماد والمقارنة، وتطوير استراتيجيات تسويقية الكترونية للمنصات المفضلة من قبل المرحلة العمرية المستهدفة لاستقطاب الطلبة، وتعزيز التعاون مع المجتمع المحلي بعقد اتفاقيات مختلفة، إضافة لتشجيع الطلبة على الانخراط في سوق العمل بعمل مشروعات ومبادرات فردية، والاستمرار في تعزيز جودة الكادر الأكاديمي كمياً ونوعياً، وأخيراً ربط البرنامج بسوق العمل عبر شراكات التدريب والتوظيف.</span></p>
<p><strong><span dir="rtl">النتائج :</span></strong></p>
<p><span dir="rtl">تعد زيادة أعداد الطلبة في البرنامج وتطورها دليلًا على نجاح البرنامج، كما يبين مؤشر رضا الطلبة وأعضاء هيئة التدريس عن البرنامج ارتفاع مستوى الرضا لديهم عمومًا.</span></p>
`,
  },
};

// أضف رقم الدليل بصيغة المعيار.الفرعي.الدليل ومسار ملف PDF الفعلي.
const evidenceFiles = {
  // '1.1.1': 'pdfs/1.1.1.pdf',
};

const topNav = document.getElementById('topNav');
const sidebarLabel = document.getElementById('sidebarLabel');
const sidebarItems = document.getElementById('sidebarItems');
const breadcrumb = document.getElementById('breadcrumb');
const contentTitle = document.getElementById('contentTitle');
const contentBody = document.getElementById('contentBody');
const welcome = document.getElementById('welcomeContent');

function icon(name, className = '') {
  const element = document.createElement('i');
  element.className = `fa-solid fa-${name} ${className}`.trim();
  element.setAttribute('aria-hidden', 'true');
  return element;
}

function setCurrent(button, container) {
  const current = container.querySelector('button[aria-current]');
  current?.classList.remove('active');
  current?.removeAttribute('aria-current');
  button.classList.add('active');
  button.setAttribute('aria-current', 'page');
}

function setBreadcrumb(parts) {
  breadcrumb.replaceChildren(icon('house'), parts[0]);
  for (const part of parts.slice(1)) {
    breadcrumb.append(icon('chevron-left'), part);
  }
}

const evidencePattern = /\[\s*(\d+\s*[.\-–]\s*\d+\s*[.\-–]\s*\d+)\s*(?:\]|\)|$)/g;

function evidenceLink(reference, file) {
  const link = document.createElement('a');
  link.className = 'pdf-link';
  // Encode path components individually so spaces and punctuation in file names work.
  link.href = file.split('/').map(encodeURIComponent).join('/');
  link.target = '_blank';
  link.rel = 'noopener';
  link.title = `الدليل ${reference}`;
  return link;
}

function renderEvidenceNumber(nodes, start, end, reference) {
  const first = nodes.find(node => start < node.end);
  const last = nodes.find(node => end <= node.end);
  const range = document.createRange();
  range.setStart(first.text, start - first.start);
  range.setEnd(last.text, end - last.start);

  if (first.text.parentElement.closest('a') ||
      last.text.parentElement.closest('a') ||
      range.cloneContents().querySelector('a')) return;

  const number = document.createElement('bdi');
  number.textContent = reference;
  const file = evidenceFiles[reference];
  let replacement = number;
  if (file) {
    replacement = evidenceLink(reference, file);
    replacement.append(number);
  }
  range.deleteContents();
  range.insertNode(replacement);
}

function evidenceNumber(source, section) {
  const [criterion, subcriterion] = section.split('.');
  const [first, middle, last] = source.split(/\s*[.\-–]\s*/);
  if (middle === subcriterion && first === criterion) return `${section}.${last}`;
  if (middle === subcriterion && last === criterion) return `${section}.${first}`;
  return source.replace(/\s/g, '');
}

function resolveEvidence(content, section) {
  const references = new Set();
  for (const paragraph of content.querySelectorAll('p')) {
    const walker = document.createTreeWalker(paragraph, NodeFilter.SHOW_TEXT);
    const nodes = [];
    let offset = 0;
    while (walker.nextNode()) {
      const text = walker.currentNode;
      const end = offset + text.length;
      nodes.push({ text, start: offset, end });
      offset = end;
    }

    const numbers = [];
    for (const match of paragraph.textContent.matchAll(evidencePattern)) {
      const reference = evidenceNumber(match[1], section);
      references.add(reference);
      const start = match.index + match[0].indexOf(match[1]);
      numbers.push({ start, end: start + match[1].length, reference });
    }
    for (const { start, end, reference } of numbers.reverse()) {
      renderEvidenceNumber(nodes, start, end, reference);
    }
  }

  for (const marker of content.querySelectorAll('[data-evidence-reference]')) {
    const reference = evidenceNumber(marker.dataset.evidenceReference, section);
    references.add(reference);
    const file = evidenceFiles[reference];
    if (file) {
      const link = evidenceLink(reference, file);
      link.append(...marker.childNodes);
      marker.replaceWith(link);
    }
  }
  return references;
}

function renderEvidence(references) {
  const section = document.createElement('section');
  section.className = 'evidence';
  const title = document.createElement('h3');
  title.textContent = 'الأدلة';
  section.append(title);

  if (references.size) {
    const list = document.createElement('ul');
    for (const reference of references) {
      const item = document.createElement('li');
      const number = document.createElement('bdi');
      number.textContent = reference;
      const file = evidenceFiles[reference];
      if (file) {
        const link = evidenceLink(reference, file);
        link.append(icon('file-pdf'), number);
        item.append(link);
      } else {
        item.append(number, ' — ملف الدليل غير متوفر');
      }
      list.append(item);
    }
    section.append(list);
  } else {
    const message = document.createElement('p');
    message.textContent = 'لا توجد مراجع لأدلة في هذا المعيار الفرعي.';
    section.append(message);
  }

  contentBody.append(section);
}

function renderSection(item, button) {
  setCurrent(button, sidebarItems);
  setBreadcrumb(item.path);
  const data = criterionContent[item.key] ?? reportContent[item.key];

  contentTitle.textContent = item.heading ?? data?.title ?? item.label;
  if (data?.content) {
    contentBody.innerHTML = data.content;
    for (const table of contentBody.querySelectorAll(':scope > table')) {
      const wrapper = document.createElement('div');
      wrapper.className = 'report-table';
      table.before(wrapper);
      wrapper.append(table);
    }
  } else {
    const message = document.createElement('p');
    message.className = 'empty-state';
    message.textContent = 'لم يُضف محتوى لهذا القسم بعد.';
    contentBody.replaceChildren(message);
  }

  if (item.number) renderEvidence(resolveEvidence(contentBody, item.number));
}

function sectionButton(item, inSubmenu = false) {
  const button = document.createElement('button');
  button.type = 'button';
  button.dataset.key = item.key;
  if (!inSubmenu) {
    button.className = 'side-btn';
    button.append(icon('file-lines', 'icon'));
  }
  button.append(item.label);
  button.addEventListener('click', () => renderSection(item, button));
  return button;
}

function showHome() {
  const home = 'الرئيسية';
  sidebarLabel.textContent = 'محتويات الرئيسية';
  const items = [
    { key: 'home-basic', label: 'معلومات أساسية' },
    { key: 'home-summary', label: 'الملخص التنفيذي' },
  ].map(item => sectionButton({ ...item, path: [home, item.label] }));

  const programLabel = 'ملف البرنامج';
  const group = document.createElement('details');
  group.className = 'side-item';
  const summary = document.createElement('summary');
  summary.className = 'side-btn';
  summary.append(icon('folder-open', 'icon'), programLabel, icon('chevron-down', 'caret'));
  const list = document.createElement('ul');
  list.className = 'submenu';

  for (const [index, label] of programFileItems.entries()) {
    const item = document.createElement('li');
    item.append(sectionButton({ key: `home-file-${index}`, label, path: [home, programLabel, label] }, true));
    list.append(item);
  }
  group.append(summary, list);
  sidebarItems.replaceChildren(...items, group);
  setBreadcrumb([home]);
  contentTitle.textContent = 'مرحبًا بكم';
  contentBody.replaceChildren(welcome.content.cloneNode(true));
}

function showCriterion(criterion, index) {
  const name = `المعيار ${ordinals[index]}`;
  const heading = `${name}: ${criterion.title}`;
  const key = `crit${index + 1}`;
  sidebarLabel.textContent = `محتويات ${name}`;

  const intro = { key: `${key}-intro`, label: 'مقدمة المعيار', heading, path: [name, 'مقدمة المعيار'] };
  const introButton = sectionButton(intro);
  const group = document.createElement('div');
  const groupTitle = document.createElement('h3');
  groupTitle.className = 'sidebar-group-title';
  groupTitle.textContent = 'المعايير الفرعية';
  group.append(groupTitle);

  for (const [subIndex, label] of criterion.subcriteria.entries()) {
    const number = `${index + 1}.${subIndex + 1}`;
    const numberedLabel = `${number} ${label}`;
    group.append(sectionButton({
      key: `${key}-sub${subIndex + 1}`,
      label: numberedLabel,
      heading: `${number} المعيار الفرعي ${ordinals[subIndex]}: ${label}`,
      path: [name, numberedLabel],
      number,
    }));
  }

  const summaryKey = `${key}-summary`;
  const summaryLabel = 'ملخص المعيار';
  const summaryButton = sectionButton({ key: summaryKey, label: summaryLabel, path: [name, summaryLabel] });
  sidebarItems.replaceChildren(introButton, group, summaryButton);
  renderSection(intro, introButton);
}

function addTopButton(key, label, showSection) {
  const button = document.createElement('button');
  button.type = 'button';
  button.dataset.top = key;
  button.textContent = label;
  button.addEventListener('click', () => {
    setCurrent(button, topNav);
    showSection();
  });
  topNav.append(button);
  return button;
}

// محتوى المعايير من تقرير التقييم الذاتي في مجلد pdfs.
const criterionContent = {
  'crit1-intro': {
    content: `
<p><strong><span dir="rtl">(درجة التقويم الإجمالية: .......)</span></strong></p>
<p><span dir="rtl">يُعد تنظيم إدارة البرنامج الأكاديمي في جامعة اليرموك حجر الأساس لضمان جودة العملية التعليمية وتحقيق أهداف برنامج الاقتصاد والمصارف الاسلامية بكفاءة وفاعلية. فالإدارة الأكاديمية الفاعلة لا تتمثل فقط في الجوانب الإدارية والإجرائية، بل تشمل بناء هيكل تنظيمي واضح المعالم، وتوزيعاً دقيقاً للأدوار والمسؤوليات، إضافة إلى توفير آليات رقابية وتشغيلية تعزز الانسجام بين مكونات البرنامج كافة. ويقوم هذا المعيار على مبادئ الحوكمة الرشيدة التي تضمن اتخاذ القرارات الأكاديمية وفق أسس موضوعية، وتوفر بيئة تعليمية مستقرة وقادرة على التطور المستمر</span>.</p>
<p><span dir="rtl">ويحرص البرنامج على الارتباط الوثيق برسالة ورؤية الكلية والجامعة، وترجمتها إلى خطط تنفيذية تسهم في تحقيق نواتج تعلم الطلبة ورفع سوية البحث العلمي وخدمة المجتمع. كما يضطلع القسم الأكاديمي بدور محوري في قيادة العملية التعليمية ومتابعة شؤون الطلبة وأعضاء هيئة التدريس، وفي تطوير الخطط الدراسية بما يتناسب مع التطورات العلمية والاحتياجات الوطنية والإقليمية. وتُعد اللجان الأكاديمية والجودة أحد المكونات الرئيسية التي تعزز فعالية الإدارة، من خلال متابعة الأداء، وتقييم الممارسات، وتقديم التوصيات المبنية على بيانات وشواهد موثقة</span>.</p>
<p><span dir="rtl">ولا ينفصل هذا المعيار عن منظومة المساءلة والشفافية، حيث يعتمد البرنامج أساليب معلنة لتنظيم العمل الأكاديمي والإداري، ويحرص على التواصل المستمر مع أصحاب العلاقة من طلبة وخريجين وأعضاء هيئة تدريس. وتتيح هذه المنهجية أُطراً واضحة للتطوير المستمر، بما يسهم في تعزيز جودة التعليم، وتحسين المخرجات، وضمان مواءمتها لمتطلبات سوق العمل وتوقعات الجهات المهنية</span>.</p>
<p><span dir="rtl">ويمثل هذا المعيار الأساس الذي تُبنى عليه بقية المعايير، إذ يوفّر الإطار المؤسسي والتنظيمي الذي يضمن تشغيل البرنامج بكفاءة، ويعزز من قدرته على التكيف مع التحديات، ويكرس ثقافة الجودة والتحسين المستمر داخل القسم والكلية والجامعة</span>.</p>
<p><span dir="rtl">الشكل (1-1): المعايير الفرعية للمعيار الأول: إدارة البرنامج الأكاديمي</span></p>
`,
  },
  'crit1-sub1': {
    content: `
<table>
<colgroup>
<col style="width: 100%">
</colgroup>
<tbody>
<tr class="odd">
<td><p><span dir="rtl">يتوفر في كلية الشريعة والدراسات الإسلامية برنامج اكاديمي يمنح درجة البكالوريوس في الاقتصاد والمصارف الإسلامية[1.1.1]، وفق هيكل اداري يتبع للهيكل التنظيمي لكلية الشريعة والدراسات الإسلامية في جامعة اليرموك، يقوم مجلس القسم بالعديد من المهام وله العديد من الصلاحيات المحددة والمعلنة لجميع أعضائه [2.1.1]، ويضم قسم الاقتصاد والمصارف الاسلامية مجلس قسم فعّال يمارس صلاحياته وفق تعليمات رسمية معتمدة [3.1.1]، تشمل: تنظيم العبء التدريسي بين أعضاء هيئة التدريس[4.1.1]، اعتماد الخطة الدراسية ومتابعة تطبيقها، ومتابعة سير العملية التعليمية في المساقات النظرية، وتقييم أداء أعضاء هيئة التدريس</span> <span dir="rtl">[5.1.1]، واعتماد إجراءات الامتحانات وأساليب التقويم [6.1.1].</span></p>
<p><span dir="rtl">كما يتوفر في برنامج بكالوريوس الاقتصاد والمصارف الإسلامية السياسات والإجراءات اللازمة لقبول الطلبة وهي موثقة بشكل رسمي، ويتم إتباع هذه السياسات بناء على السياسات التي تصدرها وزارة التعليم العالي وجامعة اليرموك سنويًا، حيث تتميز هذه السياسات بأنها واضحة ومعلنة وموثقة لأصحاب العلاقة [7.1.1].</span></p>
<p><span dir="rtl">تم تسكين برنامج بكالوريوس الاقتصاد والمصارف الإسلامية في الإطار الوطني الأردني للمؤهلات الأكاديمية في عام 2025م [8.1.1]، ويشتمل البرنامج على كافة المتطلبات الواردة في هذا الإطار، كما تتوفر في البرنامج إجراءات وآليات واضحة لدى أصحاب العلاقة، تتعلق بمراجعة متطلبات الإطار الوطني للمؤهلات، ويعنى بربط مخرجات التعلم مع واصفات الإطار الوطني وقياس نسب تحققها [9.1.1].</span></p>
<p><span dir="rtl">وتتشكل في برنامج بكالوريوس الاقتصاد والمصارف الإسلامية لجان خاصة في بداية كل عام دراسي، وذلك بقرار من مجلس برنامج بكالوريوس الاقتصاد والمصارف الإسلامية [10.1.1]، ومجلس كلية الشريعة والدراسات الإسلامية [11.1.1]، وتعمل كل لجنة وفق كتاب تكليف رسمي يحدد مهامها وصلاحياتها، وهو ما يعزز الحوكمة الأكاديمية ويُسهم في تطبيق سياسات الجامعة بكفاءة. وتُظهر محاضر هذه اللجان انتظامًا في الاجتماعات، واتخاذ قرارات بنّاءة، وتقديم توصيات تطويرية تُرفع إلى مجلس القسم لاعتمادها. [12.1.1].</span></p>
<p><span dir="rtl">بناءً على ما سبق، يتضح أن البرنامج:</span></p>
<p><span dir="rtl">• يتبع قسمًا أكاديميًا مستقرًا وواضحًا في الهيكل التنظيمي.</span></p>
<p><span dir="rtl">• يمتلك مجلس قسم فعّالًا.</span></p>
<p><span dir="rtl">• يطبّق إجراءات موثقة.</span></p>
<p><span dir="rtl">• يعمل وفق نظام حوكمة أكاديمية متقدم.</span></p>
<p><span dir="rtl">• وتتوفر لديه أدلة واضحة ومتعددة تؤكد تحقيق هذا المؤشر بمستوى عالٍ ومتقدم.</span></p></td>
</tr>
</tbody>
</table>
`,
  },
  'crit1-sub2': {
    content: `
<table>
<colgroup>
<col style="width: 100%">
</colgroup>
<tbody>
<tr class="odd">
<td><p><span dir="rtl">تتوفر في برنامج بكالوريوس الاقتصاد والمصارف الإسلامية رسالة واضحة ومعتمدة ومعلنة لجميع أطراف العلاقة [1.2.1]، وتنص على أن يسعى برنامج الاقتصاد والمصارف الإسلامية في جامعة اليرموك إلى إعداد الكوادر البشرية المؤهلة المدربة المتوافقة مع حاجات سوق العمل في مجالات العمل المصرفي والمؤسسات الاقتصادية والتعليم والإفتاء والقضاء، وتقوم بدورها الفاعل في خدمة المجتمع، من خلال مواكبة المستجدات الاقتصادية والمصرفية، وفق قيم الأصالة والمعاصرة [2.2.1]، وقد تم إعتمادها من قبل المجالس الحاكمية في الكلية، وتنسجم رسالة برنامج بكالوريوس الاقتصاد والمصارف الإسلامية مع رسالة الجامعة؛ إذ تنبثق من رسالة كلية الشريعة والدراسات الإسلامية في الجامعة</span> <span dir="rtl">[3.2.1]، وتعكس في مضمونها القيم والأهداف التي تسعى الجامعة لتحقيقها في مجال التعليم العالي، وفي هذا السياق تم إعداد مصفوفة ارتباط تبين توافق رسالة البرنامج [4.2.1]، وذلك ضمن سياق التخطيط الأكاديمي المنظم والمعتمد في الجامعة، كما تتوافق رسالة برنامج بكالوريوس الاقتصاد والمصارف الإسلامية مع متطلبات الإطار الوطني الأردني للمؤهلات الأكاديمية [5.2.1]، ومتطلبات إدماج التعلم الالكتروني [6.2.1].</span></p>
<p><span dir="rtl">ويمتلك برنامج بكالوريوس الاقتصاد والمصارف الإسلامية أهدافًا واضحة ومعتمدة ومعلنة [7.2.1]، وقد تم بناء هذه الأهداف وفق منهجية واضحة، وبما ينسجم مع أهداف كلية الشريعة والدراسات الإسلامية في جامعة اليرموك. حيث تتمثل أهداف البرنامج فيما يلي: يأمل القسم من الطالب بعد حصوله على شهادة البكالوريوس في الاقتصاد والمصارف الإسلامية أن يكون: </span></p>
<ol type="1">
<li><p><span dir="rtl">تزويد الطالب بالمعرفة الشاملة والمتكاملة والنظريات الأساسية في مجال الاقتصاد والمصارف الإسلامية.</span></p></li>
<li><p><span dir="rtl">تمثل الطالب للأخلاقيات الشرعية وقيم الوسطية والاعتدال في اتجاهه الفكري والسلوكي.</span></p></li>
<li><p><span dir="rtl">تطوير مهارات الطالب الإدراكية وقدرته على التعلم الذاتي والبحث العلمي في مجال الاقتصاد والمصارف الإسلامية.</span></p></li>
<li><p><span dir="rtl">تمكين الطلاب من تطبيق المعرفة النظرية للمالية الإسلامية.</span></p></li>
<li><p><span dir="rtl">تمكين الطالب من القيام بأدوار إيجابية فاعلة في مجتمعه وبيئة عمله في مجال الاقتصاد والمصارف الإسلامية.</span></p></li>
</ol>
<p><span dir="rtl">ويتبع برنامج بكالوريوس الاقتصاد والمصارف الإسلامية منهجية واضحة من أجل التأكد من وضوح الأهداف ودقتها وقابليتها للقياس، وذلك من خلال عرضها على أصحاب العلاقة من خبراء، وأعضاء هيئة التدريس وخريجين وأرباب العمل، حيث تم الإستعانة بهم والأخذ بأرائهم في عملية تطوير أهداف البرنامج [8.2.1]. وتتم مراجعة أهداف البرنامج بشكل دوري ووفق إجراءات وأليات معتمدة من قبل مجالس الحاكمية في الكلية، بالإضافة الى توثيق عملية المراجعة لها وإجراءات التحسين المستمر بناء على نتائج المراجع وبشكل دوري وبمحاضر رسمية</span> <span dir="rtl">[9.2.1]، وترتبط أهداف البرنامج بشكل مباشر بالخطة التنفيذية للكلية [10.2.1]، حيث يشتق منها المبادرات والمشاريع والأنشطة الأكاديمية والبحثية والمجتمعية، ويتم توظيفها في توجيه عمل اللجان وتنفيذ الخطط التشغيلية، بما يسهم</span> <span dir="rtl">في تحقيق رسالة الكلية والجامعة، ويعزز من مواءمة مخرجات البرنامج مع متطلبات الإطار الوطني الأردني للمؤهلات ومتطلبات سوق العمل.</span></p>
<p><span dir="rtl">ويمتلك برنامج بكالوريوس الاقتصاد والمصارف الإسلامية مصفوفة واضحة تبين ارتباط مخرجات التعلم للبرنامج مع أهداف كلية الشريعة والدراسات الإسلامية [11.2.1]، حيث يتم بناؤها واعتمادها وتوثيقها في المجالس الحاكمية، وتم الإعلان عنها لجميع أصحاب العلاقة من أعضاء هيئة التدريس والطلاب والخريجين وأرباب العمل [12.2.1]، وتساهم هذه المصفوفة في توجيه العملية التعليمية وتطوير المناهج وعمليات التقويم والتدريس والتدريب [13.2.1].</span></p>
<p><span dir="rtl">ويتبع برنامج بكالوريوس الاقتصاد والمصارف الإسلامية إجراءات وأليات واضحة ومعلنة وموثقة في محاضر الكلية لغايات مراجعة رسالة البرنامج وأهدافه ومخرجات التعلم للبرنامج (</span>PLOs<span dir="rtl">) [14.2.1]، حيث تتم مراجعته بشكل سنوي، وكلما دعت الحاجة لذلك وذلك بناء على ما يصدر من قرارات من المؤسسات الرسمية وكذلك التغذية الراجعة من اصحاب العلاقة (الطلبة، أعضاء هيئة التدريس والخريجون، وممثلون عن سوق العمل) ويتم توثيق هذه المشاركة في محاضر المجالس الحاكمية، كما وتستفيد لجان البرنامج من أراء اصحاب العلاقة في إجراء عملية المتابعة والتحسين المستمر على الرسالة وأهداف البرنامج ونتائج التعلم لتبقى موائمة للتطورات والمستجدات ومتطلبات سوق العمل والمجتمع [15.2.1].</span></p></td>
</tr>
</tbody>
</table>
`,
  },
  'crit1-sub3': {
    content: `
<table>
<colgroup>
<col style="width: 100%">
</colgroup>
<tbody>
<tr class="odd">
<td><p><span dir="rtl">يلتزم برنامج بكالوريوس الاقتصاد والمصارف الإسلامية بتطبيق مبادئ النزاهة والشفافية من خلال منهجيات وأليات واضحة، ومعتمدة في محاضر المجالس الحاكمية، لضمان تحقيق مبادئ النزاهة والعدالة في جميع القرارات الإدارية والأكاديمية المتخذة في إدارة البرنامج. حيث يلتزم البرنامج بمراجعة القرارات الصادرة عن إدارة البرنامج بواسطة أليات وإجراءات معتمدة في المجالس الحاكمية، تضمن التحقق من النزاهة والشفافية، وتعد تقارير دورية تتضمن نقاط القوة والضعف في تلك القرارات، وتساهم في تحسين جودة العمل الإداري والأكاديمي. [1.3.1]</span></p>
<p><span dir="rtl">ويتوفر في برنامج بكالوريوس الاقتصاد والمصارف الإسلامية تقرير سنوي ويتم تسليمه الى مجلس الكلية، بحيث يشتمل على إنجازات أعضاء هيئة التدريس، وذلك من أجل حفظ حقوقهم، وتحقيقا للأمانة العلمية وتوثيق المنجزات البحثية والأكاديمية لهم. كما يتم تطبيق إجراءات وأليات معتمدة لمراجعة هذه النقطة، وتثبيت حقوق الملكية الفكرية والعلمية لأعضاء هيئة التدريس، وذلك وفق ما أقرته المجالس الحاكمية، وفي إطار سياسات الجامعة وميثاق السلوك الأكاديمي والأخلاقي. [2.3.1]</span></p>
<p><span dir="rtl">ويطبق برنامج بكالوريوس الاقتصاد والمصارف الإسلامية منهجيات واضحة ومعتمدة في تقييم أداء الطلبة، حيث تتنوع أدوات التقييم بين الإختبارات والواجبات والمشاريع والتطبيقات الميدانية [3.3.1]، كما يتيح النظام للطالب حق مراجعة علامته وذلك ضمن ضوابط معدة ومعتمدة من المجالس الحاكمية، بما يضمن العدالة والنزاهة في التقييم. كما ويتوفر في البرنامج إجراءات وأليات لمراجعة هذه المنهجيات، بما يساهم في تحقيق قدر أكبر من الشفافية والنزاهة، وتخضع هذه الإجراءات لمراجعة الخبراء وأصحاب العلاقة، ويتم إقرارها من قبل المجالس الحاكمية تحقيقا لأقصى درجة ممكنة من النزاهة في تقييم الطلبة. وجميع هذه المنهجيات معلنة للطلبة وموثقة في دليل الطالب من أجل ضمان تحقيق مبدأ العدالة والنزاهة وضمان حقوق الطلبة</span> <span dir="rtl">[4.3.1].</span></p>
<p><span dir="rtl">ويتوفر في برنامج بكالوريوس الاقتصاد والمصارف الإسلامية منهجيات وإجراءات وأليات واضحة وموثقة في تقييم أداء أعضاء هيئة التدريس [5.3.1] والإداريين [6.3.1]، حيث تتنوع أدوات التقييم يدويا والكترونيا بحيث يشمل تقييم الطلبة، وتقييم رئيس البرنامج، وذلك ضمن ضوابط معدة ومعتمدة من المجالس الحاكمية، بما يضمن النزاهة والعدالة في العملية التقييمية.</span></p>
<p><span dir="rtl">كما يتوفر في برنامج بكالوريوس الاقتصاد والمصارف الإسلامية إجراءات واضحة ومعتمدة للتظلم وتقديم الشكاوي لكل أعضاء هيئة التدريس والطلبة وفق نماذج رسمية معتمدة [7.3.1]، ويتم التعامل معها بشفافية وموضوعية وفق أطر منظمة تخضع للمجالس الحاكمية، وذلك يساعد في تحقيق مبادئ العدالة والنزاهة. حيث تخضع إجراءات التظلم لمراجعة الدورية ضمن أليات وإجراءات معلنة ومعتمدة ويتم تطويرها سنويا من المجالس الحاكمية، ويشارك بها الخبراء وأصحاب العلاقة وذلك للمساهمة في تحقيق العدالة والنزاهة وضمان حسن التنفيذ</span> <span dir="rtl">[8.3.1].</span></p></td>
</tr>
</tbody>
</table>
`,
  },
  'crit1-sub4': {
    content: `
<table>
<colgroup>
<col style="width: 100%">
</colgroup>
<tbody>
<tr class="odd">
<td><p><span dir="rtl">يتوفر في برنامج بكالوريوس الاقتصاد والمصارف الإسلامية سياسات وإجراءات واضحة ومعتمدة لإستقطاب أعضاء هيئة التدريس، حيث تتضمن وضع شروط معينة للتعين[1.4.1]، تشمل حصول المرشح على درجاته العلمية من جامعات مرموقة ومصنفة دوليا وتتمع بسمعة بحثية مميزة، وذلك وفق تصنيفات عالمية معتمدة، كما يؤخذ بعين الإعتبار السجل البحثي والإنجازات العلمية في قواعد بيانات محكمة. ويتم إعتماد هذه السياسات والإجراءات من خلال المجالس الحاكمية [2.4.1].</span></p>
<p><span dir="rtl">وأيضاً تتوفر خطة واضحة ومعتمدة وموثقة ومعلنة في البرنامج تغطي كافة احتياجات القسم من أعضاء هيئة التدريس والكوادر المساندة استناداً إلى رسالته وأهدافه ومخرجات التعلم فيه [3.4.1].</span></p>
<p><span dir="rtl">بالإضافة الى ذلك، فإن برنامج بكالوريوس الاقتصاد والمصارف الإسلامية يطبق نظام الترقية على أعضاء هيئة التدريس الذين تتوافر فيهم الشروط المطابقة لمعايير الترقية بحسب الرتب الأكاديمية</span> <span dir="rtl">[4.4.1]، ويوجد أدلة متنوعة في البرنامج على إعتماد الترقيات لبعض أعضاء هيئة التدريس</span> <span dir="rtl">[5.4.1] مما يعكس التزام البرنامج بتطبيق سياسات الترقيات بعدالة وشفافية. إضافة إلى ذلك، يهتم القسم بتصنيفات الجامعات العالمية في تعيين أعضاء هيئة التدريس في برنامج الاقتصاد والمصارف الإسلامية، حيث يتميز البرنامج بتنوع الخلفيات الأكاديمية لأعضاء الهيئة التدريسية</span> <span dir="rtl">[6.4.1]، مع التركيز على استقطاب خريجي الجامعات المرموقة، وفقًا لهذه التصنيفات، لضمان مستوى أكاديمي متميز يتماشى مع المعايير العالمية.</span></p>
<p><span dir="rtl">ويتوفر في برنامج بكالوريوس الاقتصاد والمصارف الإسلامية لجنة متخصصة تضم أعضاء هيئة التدريس من مختلف الرتب الأكاديمية، بحيث تتناسب تركيبة اللجنة مع متطلبات المؤهل المطروح. وتهدف هذه اللجنة إلى ضمان توافق البرنامج الأكاديمي مع معايير هيئة الاعتماد، من خلال تمثيل جميع الرتب الأكاديمية المطلوبة، وكذلك الأعداد الطلابية والتوجهات التطويرية بما يضمن تحقيق أعلى مستويات الجودة والملاءمة الأكاديمية</span> <span dir="rtl">[7.4.1]</span></p>
<p><span dir="rtl">وشهد البرنامج كذلك التنوع في المجال المعرفي لأعضاء هيئة التدريس، حيث تشمل هذا التخصصات التي ينتمي إليها الأكاديميون مجالات متنوعة ومتكاملة، مثل: (الاقتصاد الإسلامي، الصيرفة الإسلامية، المالية) [8.4.1]. ويُعدّ هذا التنوع عاملًا داعمًا لتحقيق تكامل بين الجوانب النظرية والعملية، مما يسهم في إعداد طلبة البرنامج بشكل شامل ومتوازن، ويعزز من جودة العملية التعليمية واستجابتها لمتطلبات سوق العمل الشرعي.</span></p>
<p><span dir="rtl">ويتضمن البرنامج مصفوفة ارتباط بين خطة احتياجاته وبين رسالته وأهدافه ونتاجات التعلم المستهدفة [9.4.1]، مما يسهم في ضبط التخطيط وتوجيهه نحو تحقيق الرؤية والرسالة. ويحرص القسم على الاستجابة لاحتياجاته الأكاديمية من خلال إجراءات موثقة ومنظمة، تشمل تحديد التخصصات والمؤهلات المطلوبة، والإعلان عن الشواغر، وتشكيل اللجان المختصة لدراسة طلبات التوظيف والمفاضلة بين المتقدمين وفق الأسس والتعليمات المعمول بها في الجامعة، واستكمال إجراءات التعيين من خلال المجالس الحاكمية المختصة، وقد تجلى ذلك في تعيين محاضرتين متفرغتين في القسم مع بداية العام الجامعي 2025/2026، بما يسهم في تلبية احتياجات البرنامج وتعزيز كفاءة الأداء الأكاديمي [10.4.1].</span></p>
<p><span dir="rtl">وتقوم القيادة المكلفة بإدارة البرنامج بعمليات التطوير المهني والوظيفي للكوادر البشرية بما فيها مهارات تطبيق عملية التعلم الالكتروني</span> <span dir="rtl">[11.4.1]، كما توجد آليات واضحة وموثقة مطبقة ومعلنة ومتنوعة لقياس تقييم أداء أعضاء هيئة التدريس، والكوادر المساندة</span> <span dir="rtl">[12.4.1].</span></p>
<p><span dir="rtl">ويتوفر في برنامج بكالوريوس الاقتصاد والمصارف الإسلامية سياسات وإجراءات متنوعة ومعتمدة من المجالس الحاكمية فيما يتعلق بالتفرغ العلمي والبحثي</span> <span dir="rtl">[13.4.1]، بالإضافة الى خطة واضحة ومعلنة فيما يتعلق بالتطوير الوظيفي والمهني لاعضاء هيئة التدريس</span> <span dir="rtl">[14.4.1]، وذلك من أجل تعزيز جودة الأداء، وضمان إمتلاك أعضاء هيئة التدريس للمهارات الضرورية والتي تواكب المستجدات العالمية في المجال الأكاديمي والبحثي والمهني، والتي يتم إعتمادها بشكل دوري من المجالس الحاكمية. كما ويتوفر في برنامج بكالوريوس الاقتصاد والمصارف الإسلامية أليات واضحة ومعلنة وتخضع للمراجعات الدورية المتنوعة، فيما يتعلق بتقييم أداء الكادر التدريسي في جميع الجوانب الأكاديمية والإدارية والبحثية</span> <span dir="rtl">[15.4.1]، بالإضافة الى إسهاماتهم في مجال خدمة المجتمع.</span></p>
<p><span dir="rtl">ويتوفر في برنامج بكالوريوس الاقتصاد والمصارف الإسلاميةالإجراءات والأليات اللازمة لقياس ومراجعة مدى رضا الكوادر البشرية عن الخدمات المتقدمة فيما يتعلق بالتعيين والترقية وغيرها، والتي يتم تقييمها من قبل أصحاب العلاقة وأهل الخبرة، وتتم اعتمادها من قبل المجالس الحاكمية وذلك لتحسين جودة البيئة التعليمية ورفع مستوى الرضا والإنتاجية لدى جميع الكوادر البشرية. ومن الجدير بالذكر بأن أعضاء هيئة التدريس في برنامج بكالوريوس الاقتصاد والمصارف الإسلامية ينشطون بشكل ملحوظ فيما يتعلق بالمشاركة في تحكيم الأبحاث التي تتبع للمجلات العالمية المحكمة، بالإضافة الى تحكيم أبحاث المؤتمرات العالمية المحكمة والمشاركات العملية المختلفة، حيث يأخذ بهذه المشاركات في عملية قياس أداء أعضاء هيئة التدريس، وذلك من أجل المساهمة في تطوير كفاءة الأداء ورفع جودة المخرجات الأكاديمية والمشاركات البحثية. [16.4.1]</span></p>
<p><span dir="rtl">كما ويتوفر في برنامج بكالوريوس الاقتصاد والمصارف الإسلامية أليات واضحة ومعلنة وتخضع للمراجعات الدورية المتنوعة، فيما يتعلق بتقييم أداء الكادر التدريسي في جميع الجوانب الأكاديمية والإدارية والبحثية، بالإضافة الى إسهاماتهم في مجال خدمة المجتمع [17.4.1]</span></p>
<p><span dir="rtl">تبين بأنه يتوفر في برنامج بكالوريوس الاقتصاد والمصارف الإسلامية الإجراءات والأليات اللازمة لقياس ومراجعة مدى رضا الكوادر البشرية عن الخدمات المتقدمة فيما يتعلق بالتعيين والترقية وغيرها، والتي يتم تقييمها من قبل أصحاب العلاقة وأهل الخبرة، وتتم اعتمادها من قبل المجالس الحاكمية وذلك لتحسين جودة البيئة التعليمية ورفع مستوى الرضا والإنتاجية لدة جميع الكوادر البشرية</span> <span dir="rtl">[18.4.1]</span></p>
<p><span dir="rtl">من الجدير بالذكر بأن أعضاء هيئة التدريس في برنامج بكالوريوس الاقتصاد والمصارف الإسلامية ينشطون بشكل ملحوظ فيما يتعلق بالمشاركة في تحكيم الأبحاث التي تتبع للمجلات العالمية المحكمة، بالإضافة الى تحكيم أبحاث المؤتمرات العالمية المحكمة العملية المختلفة [19.4.1]، حيث يأخذ بهذه المشاركات في عملية قياس أداء أعضاء هيئة التدريس والتي تتم مراجعتها وتحديثها بشكل دوري واعتمادا من المجالس الحاكمية، وذلك من أجل المساهمة في تطوير كفاءة الأداء ورفع جودة المخرجات الأكاديمية والمشاركات البحثية.</span></p>
</td>
</tr>
</tbody>
</table>
`,
  },
  'crit1-summary': {
    title: 'ملخص المعيار الأول: إدارة البرنامج الأكاديمي',
    content: `
<p><span dir="rtl">يُعدّ الفهم الشامل والدقيق لطبيعة العمل الأكاديمي في برنامج بكالوريوس الاقتصاد والمصارف الإسلامية والبيئة المحيطة به عنصرًا أساسيًا في تكوين رؤية استراتيجية واضحة للبرنامج من قبل أصحاب القرار والمعنيين بعمليات المراجعة والتطوير، إذ يركز البرنامج على الإدارة الاستراتيجية الفاعلة، واستثمار الجهود والموارد لتقديم تعليم عالي الجودة يحقق رسالة البرنامج وأهدافه، ويترجمها إلى نتائج قابلة للقياس، مستندًا إلى خطط واستراتيجيات أكاديمية وإدارية مرنة ومبنية على أسس علمية واضحة تهدف إلى تحقيق مخرجات إيجابية ومستدامة.</span></p>
<p><span dir="rtl">ويمتاز البرنامج بهيكل تنظيمي وإداري فاعل يضمن التخطيط والتنفيذ والتطوير المستمر، ضمن إطار مؤسسي ملتزم بالأنظمة والسياسات واللوائح المعتمدة في جامعة اليرموك. وتنعكس فاعلية هذا الهيكل في توفير بيئة عمل قائمة على أسس من الشفافية، العدالة، النزاهة، ومتابعة دائمة لتطبيق السياسات الخاصة بالتقييم والتطوير والتحسين المستمر.</span></p>
<p><span dir="rtl">وتُشير التقارير السنوية الصادرة عن البرنامج إلى أنه يُدار من قبل مجلس ولجان أكاديمية متخصصة ذات صلاحيات محددة وخبرات مناسبة، تسهم في تحقيق رسالته وأهدافه بكفاءة. وتمت صياغة رسالة البرنامج وأهدافه بصورة واضحة ومتكاملة، بما ينسجم مع رسالة كلية الشريعة والدراسات الإسلامية وجامعة اليرموك، ويلبّي في الوقت ذاته تطلعات المجتمع واحتياجات سوق العمل.</span></p>
<p><span dir="rtl">وتتميز الأهداف بالواقعية، والوضوح، وإمكانية القياس، حيث يتم رصد مؤشرات الأداء من خلال تقارير سنوية شاملة، وتقويمات داخلية وخارجية لضمان جودة المخرجات.</span></p>
<p><span dir="rtl">ويحرص البرنامج على إشراك أصحاب العلاقة في عمليات المراجعة والتطوير، بما يشمل أعضاء هيئة التدريس والطلبة وأرباب العمل وخبراء المهنة، في إطار منظّم يهدف إلى اتخاذ قرارات تطويرية مدروسة. كما يلتزم البرنامج بالامتثال لمتطلبات الإطار الوطني الأردني للمؤهلات، بما يضمن التوافق بين مخرجات التعلم، وخصائص الخريجين، والمعايير الأكاديمية والمهنية المعتمدة في ميدان الشريعة والدراسات الإسلامية.</span></p>
<p><span dir="rtl">ويولي البرنامج اهتمامًا خاصًا بتطبيق معايير قبول الطلبة وفق إجراءات معلنة بوضوح في موقع الجامعة الإلكتروني، تشمل شروطًا عادلة وشفافة، وتُراعي الموارد المتاحة والقدرات التعليمية للمؤسسة. كما يحرص البرنامج على تعريف الطلبة وأعضاء هيئة التدريس بحقوقهم الأكاديمية والسلوكية، وقيم الأمانة العلمية والملكية الفكرية، وآليات التظلم والتقويم، باستخدام وسائل تواصل إلكترونية وورقية متنوعة تضمن الوضوح والتطبيق العادل.</span></p>
<p><span dir="rtl">وفيما يتعلق بالكوادر الأكاديمية، يلتزم البرنامج بسياسات واضحة في التعيين والاستقطاب، ويضمن توفر العدد الكافي من أعضاء هيئة التدريس المؤهلين وذوي الخبرات المتخصصة. ويشارك الكادر التدريسي في أنشطة بحثية وعلمية ومجتمعية تسهم في تطوير الأداء الأكاديمي، وتُجرى عمليات تقييم دورية لهم وفق معايير شفافة تُستخدم نتائجها في التخطيط للتطوير المهني والوظيفي، مع الأخذ برضاهم عن الخدمات المتاحة.</span></p>
<p><span dir="rtl">وبناءً على ما سبق، يُمكن التأكيد بأن برنامج بكالوريوس الاقتصاد والمصارف الإسلاميةقد حقق نتائج ملموسة وإيجابية ضمن معيار إدارة البرنامج الأكاديمي، كما أظهرت الأدلة والشواهد الموثقة في التقارير الرسمية لكلية الشريعة والدراسات الإسلامية وجامعة اليرموك. وأظهرت نتائج التقييمات الداخلية والخارجية توفر جميع المؤشرات اللازمة لقياس كفاءة الإدارة الأكاديمية، والتي جاءت معظمها إيجابية وتدعم استمرارية التحسين والتطوير المستند إلى معايير الجودة والاعتماد الأكاديمي.</span></p>
`,
  },
  'crit2-intro': {
    content: `
<p><strong><span dir="rtl">(درجة التقويم الإجمالية: .......)</span></strong></p>
<p><span dir="rtl">يحرص برنامج بكالوريوس الاقتصاد والمصارف الإسلاميةفي جامعة اليرموك على مواءمة خططه الدراسية مع أهداف البرنامج ونتاجاته التعليمية (المعارف، المهارات، والكفايات)، ويتم تحديثها بشكل دوري وفق متطلبات هيئة الاعتماد وسوق العمل وبمشاركة أصحاب العلاقة، كما يعتمد البرنامج على استراتيجيات تعليم وتعلّم حديثة ومتنوعة تشمل التعليم الوجاهي، الإلكتروني، والمدمج، بما يعزز التعلم النشط والتفكير النقدي وحل المشكلات.</span></p>
<p><span dir="rtl">يدعم البرنامج بيئة تعليمية متكاملة من خلال تجهيز مختبرات وقاعات حديثة، وتوفير مصادر تعلم متنوعة، وأنظمة إلكترونية مثل (</span>Moodle<span dir="rtl">) لإدارة العملية التعليمية، كما يولي البرنامج اهتمامًا خاصًا بذوي الاحتياجات الخاصة بتوفير مرافق وخدمات ميسرة لهم.</span></p>
<p><span dir="rtl">وفيما يتعلق بالقياس والتقويم، يعتمد البرنامج على آليات واضحة وموثقة لقياس مدى تحقق نواتج التعلم، من خلال الاختبارات، المشاريع، التدريب ، امتحان الكفاءة الجامعية، واستطلاعات رأي الطلبة وأرباب العمل، كما تُوظف التكنولوجيا في التعليم والتقويم، مع وجود سياسات لمعالجة الشكاوى وتقديم الاعتراضات بما يضمن العدالة والشفافية.</span></p>
<p><span dir="rtl">بذلك يحقق البرنامج تكاملاً بين <strong>الخطة الدراسية، استراتيجيات التعليم، البيئة التعليمية، وعمليات القياس والتقويم</strong>، ما يعزز جودة العملية التعليمية ويدعم التحسين المستمر.</span></p>
<p><span dir="rtl">الشكل (</span>2<span dir="rtl">-</span>1<span dir="rtl">): المعايير الفرعية للمعيار الثاني: التعليم والتعلم</span></p>
`,
  },
  'crit2-sub1': {
    content: `
<table>
<colgroup>
<col style="width: 100%">
</colgroup>
<tbody>
<tr class="odd">
<td><p><span dir="rtl">ترتبط الخطة الدراسية لبرنامج بكالوريوس الاقتصاد والمصارف الإسلامية ارتباطًا وثيقًا بأهداف البرنامج ونتاجاته التعليمية من معارف ومهارات وكفايات[</span>2<span dir="rtl">-</span>1<span dir="rtl">-</span>1<span dir="rtl">]، حيث يجري العمل على مراجعتها بشكل دوري ومنهجي بمشاركة الجهات المعنية، بما يضمن مواكبتها للتطورات الأكاديمية والتكنولوجية وملاءمتها لاحتياجات سوق العمل المحلي والإقليمي، وخلال الأعوام الخمسة الأخيرة تم تنفيذ إجراءات تطويرية موثقة شملت تحديث المقررات الدراسية[</span>2<span dir="rtl">-</span>1<span dir="rtl">-</span>2<span dir="rtl">]، وإدخال تعديلات على محتوى المقررات وموضوعاتها، وتطوير مصادر التعلم والكتب المعتمدة[</span>2<span dir="rtl">-</span>1<span dir="rtl">-</span>3<span dir="rtl">]، بما يعزز جودة العملية التعليمية. كما تلتزم الكلية باتباع خطة تطويرية مستمرة تتكامل مع متطلبات هيئة الاعتماد وضمان الجودة، إلى جانب السياسات الأكاديمية للجامعة والمعايير المرجعية الوطنية، حيث تُقر الخطط وتُعتمد من خلال مجالس الحاكمية. [</span>2<span dir="rtl">-</span>1<span dir="rtl">-</span>4<span dir="rtl">]</span></p>
<p><span dir="rtl">ويوجد في برنامج بكالوريوس الاقتصاد والمصارف الإسلاميةسياسة محددة وموثقة لإعداد وتطوير الخطط الدراسية المختلفة، وانتقال الطلبة ومعادلة المواد لضمان حقوق الطلبة والتي تندرج تحت سياسات جامعة اليرموك[</span>2<span dir="rtl">-</span>1<span dir="rtl">-</span>5<span dir="rtl">]، حيث تشكل في برنامج بكالوريوس الاقتصاد والمصارف الإسلامية لجنة خاصة تعرف بلجنة الجدول والخطط الدراسية في بداية كل عام دراسي بطريقة موثقة ومنتظمة، من أجل اتخاذ القرارات الخاصة بعملية تطوير ومراجعة الخطط الدراسية استنادا على مصفوفة توزيع نتاجات تعلم البرنامج، سواء كان للبرامج المستحدثة أو البرامج المعتمدة في البرنامج سابقًا، وكذلك عمل دراسة جدوى وتقييمات دورية لمعرفة مدى مواءمة الخطط الدراسية لمخرجات التعلم للبرامج بعد اعتمادها[</span>2<span dir="rtl">-</span>1<span dir="rtl">-</span>6<span dir="rtl">]. ويوفر برنامج بكالوريوس الاقتصاد والمصارف الإسلامية خطة دراسية ارشادية تفصيلية في مرحلة التسجيل للبرنامج الأكاديمي ومخرجات التعلم الخاص به، وذلك من خلال توفر مصفوفة واضحة لتوزيع نتاجات تعلم البرنامج على المقررات والمواد المطروحة في الخطة بشكل واضح، لزيادة وعي الطلبة بالبرنامج وأهدافه ومقرراته، لمساعدتهم على إختيار الأنسب من المواد الدراسية حسب المستوى الدراسي[</span>2<span dir="rtl">-</span>1<span dir="rtl">-</span>7<span dir="rtl">]. كما ويوجد في برنامج بكالوريوس الاقتصاد والمصارف الإسلامية سياسات وأجراءات واليات معتمدة وموثقة لمتابعة سير الخطة الدراسية وفاعليتها ومحتواها[</span>2<span dir="rtl">-</span>1<span dir="rtl">-</span>8<span dir="rtl">].</span></p></td>
</tr>
</tbody>
</table>
`,
  },
  'crit2-sub2': {
    content: `
<table>
<colgroup>
<col style="width: 100%">
</colgroup>
<tbody>
<tr class="odd">
<td><p><span dir="rtl">يحرص برنامج بكالوريوس الاقتصاد والمصارف الإسلامية على تطبيق استراتيجيات حديثة متعددة للتعلم والتعليم، والتي تشجع الطلبة على التعلم النشط والتفكير الناقد وحل المشكلات، إذ يعتمد البرنامج على استعمال طرائق التعلم التفاعلية والتطبيقية، من خلال احتواء الخطة الدراسية على أنماد متعددة للتعلم والذي يجمع بين التعليم الإلكتروني كاملًا والتعليم الوجاهي كاملًا، والتعليم المدمج (</span>2<span dir="rtl">+</span>1<span dir="rtl">)، إذ تم تحديد كل نسبة لكل نمط من هذه الانماط بالاعتماد على خطة الإدماج المعتمدة من قبل الجامعة [</span>2<span dir="rtl">-</span>2<span dir="rtl">-</span>1<span dir="rtl">].</span></p>
<p><span dir="rtl">ويتوفر في برنامج بكالوريوس الاقتصاد والمصارف الإسلامية الية واضحة وموثقة لمتابعة قياس فاعلية استخدام استراتيجيات التعليم والتعلم وأهميتها في تحقيق مخرجات التعلم للبرنامج الأكاديمي، وذلك من خلال متابعة المادة التدريسية، وأليات لعقد الإختبارات وتقييم الطلبة، وتعليمات حول أدوات القياس والتقويم[</span>2<span dir="rtl">-</span>2<span dir="rtl">-</span>2<span dir="rtl">]. وكذلك استطلاعات أراء الخبراء وأعضاء هيئة التدريس والطلبة حول تطور استراتيجيات التعليم والتعلم في البرنامج وتقويمها وتطويرها[</span>2<span dir="rtl">-</span>2<span dir="rtl">-</span>3<span dir="rtl">]. ، إضافة لعمل تقارير فصلية دورية لتقييم توظيف تكنولوجيا التعليم والتعلم الإلكتروني في العملية التعليمية التعلمية[</span>2<span dir="rtl">-</span>2<span dir="rtl">-</span>4<span dir="rtl">]. ، وتتم مناقشة هذه الاستراتيجيات وتحديثها باستمرار واعتمادها من خلال محاضر الاجتماعات المختلفة لمجالس الحاكمية[</span>2<span dir="rtl">-</span>2<span dir="rtl">-</span>5<span dir="rtl">].</span></p>
<p><span dir="rtl">يتبع برنامج بكالوريوس الاقتصاد والمصارف الإسلامية أليات وإجراءات واضحة ومعلنة وموثقة في محاضر المجالس الحاكمة[</span>2<span dir="rtl">-</span>2<span dir="rtl">-</span>6<span dir="rtl">]، لغاية متابعة أعضاء هيئة التدريس في تطبيق استراتيجات التعليم والتعلم، ويوفر البرنامج برامج تدريبية في استراتيجيات التعليم والتعلم لأعضاء هيئة التدريس لتنمية التطوير المهني لتحسين جودة أدائهم التدريسي وضمان التطبيق الفعال للإستراتيجيات بشكل عام، والاستخدام الفعال للتقنية الحديثة المتطورة بشكل خاص، والتي تتم مراجعتها بشكل دوري وفق إطار زمني محدد[</span>2<span dir="rtl">-</span>2<span dir="rtl">-</span>6<span dir="rtl">]. ، أو كلما دعت الحاجة لذلك وفق ما تستدعيه معطيات التقييم والتغذية الراجعة من أصحاب العلاقة (رئيس البرنامج، أعضاء هيئة التدريس والطلبة) [</span>2<span dir="rtl">-</span>2<span dir="rtl">-</span>7<span dir="rtl">].</span></p>
<p><span dir="rtl">ويحرص برنامج بكالوريوس الاقتصاد والمصارف الإسلامية على توظيف تكنولوجيا التعلم والتعليم الإلكتروني في التعليم والتعلم وذلك بأن تضمن الخطط الدراسية للمقررات المنهجيات المنوي استخدامها لتطبيق التعليم الإلكتروني للمواد المدمجة، إضافة لتوفير المادة الإلكترونية، والتي يتم عرضها جميعها من خلال البرمجيات التعليمية المعتمدة مثل المودل (</span>Moodle<span dir="rtl">) [</span>2-2-8<span dir="rtl">]. كما يقوم البرنامج وبشكل مستمر باستطلاع آراء الطلبة في عملية التعليم الالكتروني كأحد أهم الأنماط المستخدمة في التعليم في الجامعة من خلال الاستبيانات المختلفة[</span>2<span dir="rtl">-</span>2<span dir="rtl">-</span>9<span dir="rtl">]، ويوجد في البرنامج استراتيجيات تعليم وتعلم واضحة، وتتميز بالوضوح والتوثيق ومعلنة لدى جميع أصحاب العلاقة والتي تتم تطبيقها لأثراء العملية التعليمية وتنمية قدرات الإبداع والإبتكار للطلبة، وتنمية والمهارات البحثية لديهم، وتتتم ومراجعتها بشكل دوري من أعضاء هيئة التدريس والخبراء. [</span>2<span dir="rtl">-</span> 2<span dir="rtl">-</span>10<span dir="rtl">]</span></p></td>
</tr>
</tbody>
</table>
`,
  },
  'crit2-sub3': {
    content: `
<table>
<colgroup>
<col style="width: 100%">
</colgroup>
<tbody>
<tr class="odd">
<td><p><span dir="rtl">يقوم برنامج بكالوريوس الاقتصاد والمصارف الإسلامية بشكل دوري ومنتظم على تحديث مصادر التعلم والكتب المعتمدة لدعم عملية التعليم والتعلم ورفع كفاءتها، حيث يوفر البرنامج قائمة فصلية للمراجع والكتب الداعمة للبرامج الأكاديمية في البرنامج [</span>2<span dir="rtl">-</span>3<span dir="rtl">-</span>1<span dir="rtl">]، إضافة لتوفير الجامعة عدد من المرافق والمختبرات التي تدعم مواكبة التعليم في البرنامج لمتطلبات التعلم الحديثة للوصول لأفضل مخرجات ممكنة، وتتوفر في البرنامج أليات متنوعة لمراجعة وتقيم المصادر المتوفرة من خلال نموذج قائمة مصادر التعليم والتعلم المختلفة. ويحرص برنامج بكالوريوس الاقتصاد والمصارف الإسلامية على مواكبة التطورات التعليمية، حيث يتوفر نظام تعلم الكتروني ومنصات تعلم عن بعد تفاعلية وغير تفاعلية (</span>Moodle<span dir="rtl">) [</span>2-3-2<span dir="rtl">]، وجاءت هذه الخطوة إنسجاما مع قرارات مجلس التعليم العالي بهذا الخصوص لتدريس بعض المساقات الجامعية وفق نظام التعلم عن بعد (</span>Online<span dir="rtl">)، ويتوافر لدى البرنامج أدلة متنوعة لعمليات التنفيذ وقياس الفاعلية. [</span>2<span dir="rtl">-</span>3<span dir="rtl">-</span>3<span dir="rtl">]</span></p>
<p><span dir="rtl">يحرص برنامج بكالوريوس الاقتصاد والمصارف الإسلامية على توفير البيئة التعليمية الملاءمة من خلال توفير الأنظمة والمرافق اللازمة لإتمام جميع أنماط التعليم (الوجاهي والمدمج والإلكتروني) واستراتيجياته، وكذلك يتوفر نظام الكتروني لإنشاء الإمتحانات الإلكترونية، وتتم مراجعة وتقييم من خلال التقارير الفصلية الدورية الموثقة لتقييم العملية التعليمية الإلكترونية[</span>2<span dir="rtl">-</span>3<span dir="rtl">-</span>4<span dir="rtl">]، ويتوفر في برنامج بكالوريوس الاقتصاد والمصارف الإسلامية المختبرات الحديثة والقاعات والتجهيزات اللازمة لتحقيق أهداف البرنامج ونتاجات تعلمه المتوقعة، إذ تتوفر في عدد من القاعات الدراسية أجهزة عرض (</span>Data Show<span dir="rtl">) إضافة لتوفر أجهزة حاسوب وقاعة ذكية [</span>2<span dir="rtl">-</span>3<span dir="rtl">-</span>5<span dir="rtl">].</span></p>
<p><span dir="rtl">وضمن سياسة الجامعة في توفير البنية التحتية اللازمة، تتوافر المرافق المناسبة لإحتياجات أعضاء هيئة التدريس والعاملين والطلبة في برنامج الاقتصاد والمصارف الإسلامية، ويحرص البرنامج على مقارنة المرافق بمثيلاتها المستخدمة في المباني الأخرى لدى المؤسسة، والحصول على التغذية الراجعة الدورية الموثقة للخدمات المقدمة من خلال استطلاع أراء أصحاب العلاقة من الطلبة وأعضاء هيئة التدريس والعاملين في برنامج الاقتصاد والمصارف الإسلامية[</span>2<span dir="rtl">-</span>3<span dir="rtl">-</span>6<span dir="rtl">]. وتولي الجامعة عمومًا (ومنها برنامج الاقتصاد والمصارف الإسلامية) اهتمامًا كبيرًا لذوي الاحتياجات الخاصة، وذلك بتوفير جميع التسهيلات التي تحتاجه هذه الفئة[</span>2<span dir="rtl">-</span>3<span dir="rtl">-</span>7<span dir="rtl">]، ويتم تزويد كل مدرس في برنامج بكالوريوس الاقتصاد والمصارف الإسلامية بقوائم الطلبة من ذوي الاحتياجات الخاصة بداية كل فصل دراسي (في حال وجود طلبة يدرسون في البرنامج) لمتابعة اجراءاتهم وتسهيل مهمتهم[</span>2<span dir="rtl">-</span>3<span dir="rtl">-</span>8<span dir="rtl">]، اضافة إلى قياس ومراجعة فعالية كفاءة المرافق المخصصة لذوي الحاجات الخاصة بدرجة جيدة وتوفر إرشادات كافية وتؤدي بشكل جيد[</span>2<span dir="rtl">-</span>3<span dir="rtl">-</span>9<span dir="rtl">].</span></p>
<p><span dir="rtl">ويتوفر في برنامج بكالوريوس الاقتصاد والمصارف الإسلامية أليات وإجراءات واضحة وموثقة ومعلنة لدى أصحاب العلاقة، تتعلق بفاعلية وكفاءة مصادر التعلم والمرافق والتجهيزات بأنواعها، ويتم مراجعتها وتقييمها بشكل دوري من أصحاب العلاقة (الطلبة وأعضاء هيئة التدريس والخبراء) [</span>2<span dir="rtl">-</span>3<span dir="rtl">-</span>10<span dir="rtl">].</span></p>
<p><span dir="rtl">ويسعى برنامج بكالوريوس الاقتصاد والمصارف الإسلامية الى تحسين العملية التعليمية للبرنامج ومقرراته، فقد قام برنامج بكالوريوس الاقتصاد والمصارف الإسلامية بتطوير المحتوى لبعض المقررات، وبدأ البرنامج فعليا بحوسبة بعض المقررات من خلال إستخدام خبرات أعضاء هيئة التدريس المتخصصين في هذا المجال. [</span>2<span dir="rtl">-</span>3<span dir="rtl">-</span>11<span dir="rtl">]</span></p></td>
</tr>
</tbody>
</table>
`,
  },
  'crit2-sub4': {
    content: `
<table>
<colgroup>
<col style="width: 100%">
</colgroup>
<tbody>
<tr class="odd">
<td><p><span dir="rtl">يتوفر لدى برنامج بكالوريوس الاقتصاد والمصارف الإسلامية إجراءات وأليات واضحة وموثقة ومعتمدة لدى أصحاب العلاقة، تتعلق بمتابعة تحقيق نتاجات التعلم للمقررات لدى الطلبة ومستوى تحصيلهم الدراسي، وذلك من خلال تقييم المواد الدراسية وتطويرها وكذلك التقييم الدوري لمخرجات التعلم من قبل جهات عدة (الطلبة، وأعضاء هيئة التدريس، وأرباب العمل)، ومن هذه الإجراءات: نتائج الطلبة في الإختبارات، الواجبات والمشاريع النهائية للمقررات، إجراءات التدريب الميداني، نتائج امتحان الكفاءة الجامعية، استبانات تقييم الطلبة لمادة نظرية ومادة عملية، بالإضافة الى إجراءات متابعة الخريجين والتي تتضمن إستطلاعات رأي الخريجين وأرباب العمل. كما وتتوفر سياسة واضحة لتوزيع الدرجات لكل نمط من أنماط التعليم. [</span>2<span dir="rtl">-</span>4<span dir="rtl">-</span>1<span dir="rtl">]</span></p>
<p><span dir="rtl">ويقوم برنامج بكالوريوس الاقتصاد والمصارف الإسلاميةبربط أسئلة الاختبارات وأدوات التقويم الأخرى مع مخرجات التعلم وتحليلها بشكل منهجي واضح وموثق، وذلك باستخدام برمجية (</span>Excel<span dir="rtl">) وغيرها التي تقدم وصفًا شاملًا لعضو هيئة التدريس والإدارات عن مدى تحقق مخرجات التعلم على مستوى الطالب والشعبة عمومًا. ويقوم كل عضو من أعضاء الهيئة التدريسية بتقديم ملف للمادة الدراسية والذي يسلم إلكترونيًا لأغراض المتابعة والحفظ [</span>2<span dir="rtl">-</span>4<span dir="rtl">-</span>2<span dir="rtl">]. وبما أن عملية التقويم عملية شمولية فإن برنامج بكالوريوس الاقتصاد والمصارف الإسلاميةيعمد الى تطبيق استبانات رضا كل من الطلبة وأعضاء هيئة التدريس عن عملية التعليم والتعلم، إضافة لتحليل نتائج رضا أعضاء هيئة التدريس عن الدورات التدريبية الخاصة بعملية التعليم الإلكتروني ومنهجياته، واستخدام النتائج للحكم على مدى تحقق معايير الخطة التحسينية لعملية التعليم الإلكتروني لكلية الشريعة عمومًا. [</span>2<span dir="rtl">-</span>4<span dir="rtl">-</span>3<span dir="rtl">]</span></p>
<p><span dir="rtl">ويتوفر في برنامج بكالوريوس الاقتصاد والمصارف الإسلامية أجراءات للشكاوي والمقترحات من قبل الطلبة، وذلك من خلال نماذج الكترونية ومكتوبة تعنى بتقديم شكاوي الطلبة بما يتعلق بالمشاكل والصعوبات الأكاديمية التي يتعرض لها الطلبة أثناء الدراسة[</span>2<span dir="rtl">-</span>4<span dir="rtl">-</span>4<span dir="rtl">]، حيث توجد لجنة خاصة تشكل بقرار من مجلس الكلبة في بداية العام الدراسي، ولها مهاما الخاصة معتمدة وموثقة ومعلنة، وذلك من أجل النظر في تلك الشكاوي وتقديم التغذية الراجعة بكل عدالة، وذلك من أجل الإستمرار في عملية التطوير والتحسين والمحافظة على الأداء المتميز. كما تتوفر نماذج موحدة للاعتراض على نتائج الامتحانات إضافة لتوفر إجراءات للشكاوى والمقترحات. [</span>2<span dir="rtl">-</span>4<span dir="rtl">-</span>5<span dir="rtl">]</span></p>
<p><span dir="rtl">ويوجد في برنامج بكالوريوس الاقتصاد والمصارف الإسلامية سياسات وإجراءات واضحة وموثقة لملائمة وشمولية اختبارات المقررات وأسئلتها لتحقيق نتاجات التعلم الخاصة بالمقرر والبرنامج [</span>2<span dir="rtl">-</span>4<span dir="rtl">-</span>6<span dir="rtl">]، بالإضافة الى حرص برنامج بكالوريوس الاقتصاد والمصارف الإسلامية كجزء من جامعة اليرموك، إعلان تعليمات امتحان الكفاءة الجامعية عبر موقع الجامعة الإلكتروني[</span>2<span dir="rtl">-</span>4<span dir="rtl">-</span>7<span dir="rtl">]، إضافة للإعلان عن مواعيد عقد امتحان الكفاءة للطلبة[</span>2<span dir="rtl">-</span>4<span dir="rtl">-</span>8<span dir="rtl">]، كما يقوم برنامج بكالوريوس الاقتصاد والمصارف الإسلامية بعمل ورشات تدريبية للطلبة قبل عقد امتحان الكفاءة بهدف التأكيد على امتلاكهم لأهم المهارات والمعلومات اللازمة وعمل اختبارات تجريبية[</span>2<span dir="rtl">-</span>4<span dir="rtl">-</span>9<span dir="rtl">]. كما يقوم البرنامج بعرض النتائج الخاصة بامتحان الكفاءة وتحليل نتائج الطلبة للوقوف على أهم نقاط القوة ومعالجة نقاط الضعف[</span>2<span dir="rtl">-</span>4<span dir="rtl">-</span>10<span dir="rtl">].</span></p>
<p><span dir="rtl">ويتوفر لدى برنامج بكالوريوس الاقتصاد والمصارف الإسلامية أليات واضحة وموثقة ومعتمدة لدى أصحاب العلاقة، تتعلق بإجراءات التدقيق الداخلي والخارجي لمنح الطلبة الدرجات العلمية حسب إنجازاتهم، ومستوى تحصيلهم الدراسي، وذلك من خلال تقييم نتائج الإختبارات والواجبات والمشاريع، بالإضافة الى إجراءات متابعة الخريجين والتي تتضمن إستطلاعات رأي الخريجين وأرباب العمل. [</span>2<span dir="rtl">-</span>4<span dir="rtl">-</span>11<span dir="rtl">]</span></p>
</td>
</tr>
</tbody>
</table>
`,
  },
  'crit2-summary': {
    title: 'ملخص المعيار الثاني: التعليم والتعلم',
    content: `
<table>
<colgroup>
<col style="width: 13%">
<col style="width: 13%">
<col style="width: 13%">
<col style="width: 13%">
<col style="width: 13%">
<col style="width: 18%">
<col style="width: 15%">
</colgroup>
<tbody>
<tr class="odd">
<td colspan="5"><span dir="rtl">العام الدراسي</span></td>
<td colspan="2"><span dir="rtl">المعيار</span></td>
</tr>
<tr class="even">
<td>2025-2026</td>
<td>2024-2025</td>
<td>2023-2024</td>
<td>2022-2023</td>
<td>2021-2022</td>
<td><strong><span dir="rtl">مؤشرات الاداء</span></strong></td>
<td><span dir="rtl">البند</span></td>
</tr>
<tr class="odd">
<td colspan="5"><span dir="rtl">يحرص البرنامج على توافق تصميم البرنامج التعليمي ونواتج التعلم المستهدفة للبرنامج ومقرراته الدراسية مع أهدافه، وكذلك مطابقة نواتج التعلم المستهدفة للمعايير الأكاديمية المرجعية المتبناة ليتأكد البرنامج من مساهمة محتويات البرنامج التعليمي المقدمة في تنمية المعارف والمهارات والكفاءات، ومنها حل المشكلات، التفكير، المهارات الإجتماعية وغيرها.</span></td>
<td><span dir="rtl">وصف لأهداف التعلم وربطها بمخرجات التعلم</span></td>
<td><span dir="rtl">أهداف التعليم والتعلم</span></td>
</tr>
<tr class="even">
<td colspan="5"><span dir="rtl">لبرنامج بكالوريوس الاقتصاد والمصارف الإسلاميةاستراتيجيات للتدريس والتعليم والتقويم يتم اعتمادها من مجلس القسم، وتتضمن الإستراتيجيات أنماط متنوعة تقليدية وغير تقليدية للتدريس والتعلم، حيث يتم الإختيار منها بناء على المحتوى التعليمي وبما يتناسب وكل مقرر لكي يتحقق إكساب الطلبة المعارف والمهارات اللازمة.</span></td>
<td><span dir="rtl">محاضرات، تعلم نشط، تعلم ذاتي، تعليم الكتروني، دراسات حالة</span></td>
<td><span dir="rtl">طرق التدريس المستخدمة</span></td>
</tr>
<tr class="odd">
<td colspan="5"><span dir="rtl">يقوم برنامج بكالوريوس الاقتصاد والمصارف الإسلاميةبمراجعة توصيفات المقررات والمصفوفات والتأكد من استيفاء جميع العناصر المطلوبة والتأكد من وجود إتساق بين طرق التدريس وأساليب التقييم ونواتج التعلم المستهدفة.</span></td>
<td><span dir="rtl">شرح مختصر حول مدى ملائمة طرق التدريس ومخرجات التعلم</span></td>
<td><span dir="rtl">مواءمة طرق التدريس مع مخرجات التعلم</span></td>
</tr>
<tr class="even">
<td colspan="5"><span dir="rtl">قام البرنامج بتوظيف أدوات التكنولوجيا وتطبيقها في عملية التعليم والتعلم، بالإضافة الى استخدامها في عملية التقويم والإختبارات.</span></td>
<td><span dir="rtl">أنظمة ادارة التعلم، محتوى الكتروني، منصات تعليمية</span></td>
<td><span dir="rtl">استخدام التكنولوجيا في التعليم</span></td>
</tr>
<tr class="odd">
<td colspan="5"><ul>
<li><p><span dir="rtl">تجهيز عدد من المختبرات والقاعات الصفية بالتكنولوجيا اللازمة لعملية التعليم والتعلم.</span></p></li>
<li><p><span dir="rtl">توفير مصادر التعلم والكتب والمراجع اللازمة للمقررات.</span></p></li>
<li><p><span dir="rtl">عقد العديد من الدورات لتطوير أعضاء هيئة التدريس وتزويدهم بإستراتيجات التدريس الحديثة وغيرها.</span></p></li>
</ul>
</td>
<td><span dir="rtl">مبادرات تطوير المناهج، تحسين بيئة التعلم، دعم أعضاء هيئة التدريس</span></td>
<td><span dir="rtl">تحسينات تم تنفيذها</span></td>
</tr>
</tbody>
</table>
`,
  },
  'crit3-intro': {
    content: `
<p><strong><span dir="rtl">(درجة التقويم الإجمالية: .......)</span></strong></p>
<p><span dir="rtl">يعتمد برنامج بكالوريوس الاقتصاد والمصارف الإسلاميةسياسة متكاملة تعزز البحث العلمي من خلال خطط بحثية سنوية، ودعم النشر في قواعد البيانات العالمية مثل</span> Scopus <span dir="rtl">و</span>Clarivate <span dir="rtl">مع حوافز مالية، مما أسهم في زيادة ملحوظة في الأبحاث والاستشهادات بين</span> 2021<span dir="rtl">-</span> 2026<span dir="rtl">، كما يعزز التعاون الأكاديمي عبر اتفاقيات بحثية دولية والمشاركة في المؤتمرات المصنفة.</span></p>
<p><span dir="rtl">في مجال الإيفاد، يلتزم البرنامج بسياسات الجامعة المعتمدة ويطبق إجراءات إلكترونية واضحة، وتوفير برامج تدريبية لتطوير أعضاء الهيئة التدريسية في مجالات أكاديمية وبحثية متخصصة.</span></p>
<p><span dir="rtl">أما الابتكار فيتم دعمه من خلال سياسات الملكية الفكرية وحاضنات الأعمال، وتشجيع الطلبة على المشاركة في مشاريع ريادية ومسابقات محلية وعربية، ما يعكس بيئة أكاديمية محفزة على الإبداع والتميز.</span></p>
`,
  },
  'crit3-sub1': {
    content: `
<table>
<colgroup>
<col style="width: 100%">
</colgroup>
<tbody>
<tr class="odd">
<td><p><span dir="rtl"> يتبع برنامج بكالوريوس الاقتصاد والمصارف الإسلاميةفي كلية الشريعة سياسة تتماشى مع سياسة جامعة اليرموك، بهدف تعزيز البحث العلمي في مختلف المجالات التعليمية. حيث يطبق البرنامج نظام وتعليمات البحث العلمي ويلتزم بتنفيذ والإجراءات الخاصة بالبحث العلمي، وفقًا لما تنص عليه سياسة الجامعة، مع الحرص على تطبيق الأليات والأنظمة المتعلقة بإجراءات الأبحاث والمجموعات البحثية بالإضافة الى المشاركة في المشاريع البحثية المدعومة من عمادة البحث العلمي وحضور المؤتمرات العلمية وفق إجراءات محددة ومعتمدة، لضمان جودة الأبحاث ودعم الابتكار الأكاديمي[</span>3<span dir="rtl">-</span>1<span dir="rtl">-</span>1<span dir="rtl">].</span></p>
<p><span dir="rtl">لضمان الشفافية والوصول إلى المعلومات الضرورية لجميع الباحثين. كما يتبع برنامج بكالوريوس الاقتصاد والمصارف الإسلامية سياسة الدعم للنشر العلمي لعمادة البحث العليم في الجامعة والتي تنص على تقديم المكافات لحالات النشر في قواعد البيانات العالمية مثل سكوباس ، وجميع هذه السياسات والتعليمات متوفرة ومعلنة على موقع عمادة البحث العلمي الإلكتروني في جامعة اليرموك. [</span>3<span dir="rtl">-</span>1<span dir="rtl">-</span>2<span dir="rtl">] ،</span></p>
<p><span dir="rtl">يتوفر في برنامج بكالوريوس الاقتصاد والمصارف الإسلامية خطة بحثية سنوية لتعزيز جودة ونوعية البحث العلمي والأبحاث المنشورة، حيث يتم متابعتها بشكل دوري من قبل لجنة المجلات والبحث العلمي في البرنامج وهي موثقة ومعلنة لأصحاب العلاقة من أجل تنفيذ المهام المطلوبة منها ومتابعة التزام أعضاء هيئة التدريس بتنفيذ الخطة البحثية للبرنامج وتوثيق مؤشرات الأداء[</span>3<span dir="rtl">-</span>1<span dir="rtl">-</span>3<span dir="rtl">]، حيث انعكس عمل اللجنة وخطتها في تنفيذ الخطة البحثية للبرنامج بشكل إيجابي على أعداد البحوث المنشورة في القواعد العالمية</span>Scopus. [3-1-4]<span dir="rtl">.</span></p>
<p><span dir="rtl">من جهةٍ أخرى، يسعى برنامج بكالوريوس الاقتصاد والمصارف الإسلامية من خلال عمادة البحث العلمي في جامعة اليرموك الى توقيع اتفاقيات تعاون هادفة مع مؤسسات تعليمية وبحثية تتم مراجعتها بشكل سنوي[</span>3<span dir="rtl">-</span>1<span dir="rtl">-</span>5<span dir="rtl">]، وذلك من أجل الرقي بمستوى البحث العلمي في البرنامج. حيث أسهمت هذه الإتفاقيات في السنوات الأخيرة في تحقيق زيادة ملحوظة في النشر البحثي للبرنامج ونوعية الأبحاث ومستوى تصنيف المجلات الدولية التي تم النشر بها. كما أسفرت الإتفاقيات إلى دعمِ المشاركةِ في المؤتمراتِ العلميةِ ونشرِ الأبحاثِ في المجلاتِ المحكمةِ[</span>3<span dir="rtl">-</span>1<span dir="rtl">-</span>6<span dir="rtl">]، وذلك من خلالِ توفيرِ قواعدِ بياناتٍ توثقُ المشاريعِ البحثيةِ والأبحاثِ المنشورةِ من قبلِ أعضاءِ هيئةِ التدريسِ في برنامج الاقتصاد والمصارف الإسلامية. ويكلف البرنامج أعضاءَ هيئةِ التدريسِ بتوثيقِ سيرتهم الذاتيةِ والأبحاثِ التي شاركوا بها في الموقعِ الإلكترونيِّ الخاصِّ بالجامعةِ، ويتمُّ تحديثُ هذه البياناتِ ومراجعتها بشكلٍ دوريٍ لضمانِ شفافيتها ومصداقيتها[</span>3<span dir="rtl">-</span>1<span dir="rtl">-</span>7<span dir="rtl">]. تُعتبرُ هذه الإجراءاتِ من الخطواتِ الأساسيةِ التي تضمنُ تطورَ البحثِ العلميِّ في برنامج بكالوريوس الاقتصاد والمصارف الإسلامية بما يتماشى مع سياساتِ كليةِ الشريعة في جامعةِ اليرموك[</span>3<span dir="rtl">-</span>1<span dir="rtl">-</span>8<span dir="rtl">] .</span></p>
<p><span dir="rtl">يولي برنامج بكالوريوس الاقتصاد والمصارف الإسلامية أهمية عالية لدعم مشاركة الطلاب في مشاريع البحث العلمي كما في الكلية، حيث يتبع البرنامج سياسات وإجراءات موثقة ومعلنة تستهدف تعزيز دور الطلبة كباحثين متميزين. حيث أثمرت هذه الإجراءات عن مشاركة العديد من طلبة البرنامج في المؤتمرات الطلابية السنوية التي تنظمها الجامعات الأردنية، وذلك من خلال تقديم مشاريع بحثية تعكس القدرات البحثية والعلمية للطلبة، وتجسد مدى التزامهم في الانخراط في البيئة البحثية. [</span>9.1.3<span dir="rtl">] تبين أيضا حرص أعضاء هيئة التدريس في برنامج بكالوريوس الاقتصاد والمصارف الإسلامية على المشاركة الدورية في المؤتمرات العملية المرموقة والمصنفة عالميا في مختلف القواعد الدولية ذات السمعة العلمية[</span>10.1.3<span dir="rtl">] ، وقد تولي ميزانية كلية الشريعة بالتعاون مع جامعة اليرموك اهتمامًا كبيرًا لدعم البحث العلمي، وذلك من خلال رصد مكافات وأجور سنوية للنشر العلمي[</span>11.1.3<span dir="rtl">] ، وقد أثمر ذلك عن زيادة في عدد الأبحاث المنشورة في مجلات دولية مصنفة ضمن قواعد البيانات المصنفة دوليا، ويعد ذلك مؤشرا مهما على تقدم الجانب البحثي والعلمي لأعضاء برنامج الاقتصاد والمصارف الإسلامية. [</span>12.1.3<span dir="rtl">]</span></p>
<p><span dir="rtl">أما فيما يتعلق بتأليف الكتب العلمية، يتوفر في برنامج بكالوريوس الاقتصاد والمصارف الإسلامية بعض الكتب التي يجري العمل عليها وذلك لرفد البرنامج بكتب علمية تتبع لإعضاء هيئة التدريس وتشجيعا لتنفيذ الخطة الاستراتيجية للبرنامج. [</span>13.1.3<span dir="rtl">] ،</span></p>
<p><span dir="rtl">يتوفر في برنامج بكالوريوس الاقتصاد والمصارف الإسلامية آليات منظمة لقياس الإنتاج العلمي لأعضاء هيئة التدريس، حيث يعلم البرنامج أعضاء الهيئة التدريسية بوجود تقييمات سنوية تستند الى معايير متنوعة[</span>14.1.3<span dir="rtl">] ، منها الإنتاج العلمي والأنشطة البحثية، ويتم ذلك ضمن سياق البرنامج لرفع نسبة النشر العلمي في قواعد البيانات الدولية. حيث يصدر البرنامج تقارير سنوية فيما يتعلق بالبحث العلمي، وذلك من أجل الوقوف على نقط القوة وتعزيزها ومعرفة نقاط الضعف وتقديم التوصيات من أجل معالجتها وزيادة المساهمات العلمية. [</span>15.1.3<span dir="rtl">] ،</span></p></td>
</tr>
</tbody>
</table>
`,
  },
  'crit3-sub2': {
    content: `
<table>
<colgroup>
<col style="width: 100%">
</colgroup>
<tbody>
<tr class="odd">
<td><p><span dir="rtl">يعد الابتعاثُ لِلدراسةِ داخلَ المملكةِ وخارجَها رافِدًا مهمًّا وأساسيًّا لدعمِ المؤسساتِ التعليميةِ، والمساهمةِ في تحقيقِ التنميةِ المستدامةِ للمواردِ البشريةِ، وتوفيرِ الكوادرِ والكفاءاتِ المتميزةِ المؤهلةِ لتلبيةِ احتياجاتِ سوقِ العملِ، وفقًا للنظمِ والمعاييرِ الأكاديميةِ العالميةِ. يهدفُ الابتعاثُ والتدريبُ إلى تأهيلِ منتسبي البرنامج علميًّا وَتَطْبِيقِيًّا،</span></p>
<p><span dir="rtl">ونظرًا للدورِ المهمِّ الذي يمثله الإيفادُ والابتعاثُ في نماءِ البرنامج وأداءِ رسالتِه بالشكلِ المطلوبِ. فقد وضعَ البرنامج ممثلًا بالجامعةِ سياسةَ الإيفادِ وإجراءاتِها ونماذجَها، وسياسةَ الابتعاثِ وإجراءاتِها ونماذجَها، وحرصتْ على توفيرِ وسائطِ النشرِ لسياسةِ وإجراءاتِ الإيفادِ والابتعاثِ. كما حرصتْ على توفيرِ وسائطِ نشرٍ لتعليماتِ البعثاتِ العلميةِ على الموقع الإلكتروني للجامعة، وإجراءاتِ تنظيمِ ومتابعةِ عقودِ الإيفادِ والابتعاثِ، وتعليماتِ إيفادِ الموظفينَ للدوراتِ الإداريةِ أو الأكاديميةِ أو المهنيةِ. [</span>1.2.3<span dir="rtl">] ،</span></p>
<p><span dir="rtl">يتوفر في برنامج بكالوريوس الاقتصاد والمصارف الإسلامية معايير ونماذج منظمة تستخدم في عمليات الإبتعاث، حيث تتم هذه العمليات وفق شروط وسياسات محددة تضمن جودة المبتعثين ومتابعة أوضاعهم وتمثل الجامعة تمثيلا مميزا[</span>2.2.3<span dir="rtl">]. ولكن لا يوجد أي شخض مبتعث في قسم الاقتصاد والمصارف الإسلامية حاليا.</span></p>
<p><span dir="rtl">يحرص أعضاء برنامج بكالوريوس الاقتصاد والمصارف الإسلامية على الإسهام الفاعل في تطوير البيئة الأكاديمية داخل الجامعة من خلال تنظيم الدورات التدريبية تحت مظلة كلية الشريعة، وذلك بهدف الارتقاء بمستوى الأداء الأكاديمي والإداري لأعضاء هيئة التدريس. ومن أبرز البرامج التي يشارك فيها اعضاء هيئة التدريس في القسم هو برنامج تهيئة أعضاء هيئة التدريس الجدد[</span>3.2.3<span dir="rtl">]، الذي يهدف إلى تزويدهم بالمعرفة والمهارات اللازمة للاندماج الفعّال في بيئة التعليم الجامعي، بالإضافة إلى برنامج تطوير قدرات أعضاء هيئة التدريس[</span>5.2.3<span dir="rtl">]، الذي يركز على تعزيز مهارات التدريس، وأساليب التقييم الحديثة، والبحث العلمي، مما يسهم في تحسين جودة العملية التعليمية وضمان تطبيق أحدث الممارسات الأكاديمية داخل الجامعة. اضافة غلى ذلك، فقد شارك عدد من اعضاء هيئة التدريس في القسم بحضور ورشات تدريبية متخصصة في مجال الشريعة بهدف تطوير مهاراتهم في هذا المجال [</span>6.2.3<span dir="rtl">] ،</span></p></td>
</tr>
</tbody>
</table>
`,
  },
  'crit3-sub3': {
    content: `
<table>
<colgroup>
<col style="width: 100%">
</colgroup>
<tbody>
<tr class="odd">
<td><p><span dir="rtl">تسعى جامعة اليرموك ككل وبرنامج بكالوريوس الاقتصاد والمصارف الإسلامية بشكل خاص إلى تعزيز الإبداع والابتكار اذ توفر سياسات واضحة ومعتمدة في إطار تعزيز الجودة الأكاديمية والبحثية، والتي تركز على استحداث ومتابعة وتطوير وتقييم المشاريع الريادية وحاضنات الأعمال. [</span>1.3.3<span dir="rtl">]</span></p>
<p><span dir="rtl">تعتمد جامعة اليرموك سياسات وأليات لتسجيل براءات الإختراع لأعضاء هيئة التدريس، وذلك من خلال إصدار تعليمات منظمة مثل حقوق الملكية الفكرية وغيرها. [</span>2.3.3<span dir="rtl">]</span></p>
<p><span dir="rtl">كما ويهتم برنامج بكالوريوس الاقتصاد والمصارف الإسلامية وكلية الشريعة وجامعة اليرموك بالمبدعين، من خلال الموافقة على مشاركتهم في الأنشطة الإبداعية المختلفة والمشاريع المبتكرة، بالإضافة الى الموافقة على المشاريع السنوية المقدمة لصندوق دعم البحث العلمي والإبتكار [</span>3.3.3<span dir="rtl">]</span></p>
<p><span dir="rtl">تتوفر تعليمات للمركز الريادي وحاضنات الأعمال في جامعة اليرموك، لتشجيع الطلبة على التقديم لمختلف المشاريع الريادية والبحثية من أجل تقييمها. حيث شارك بعض الطلبة في العديد من الفعاليات والمحاضرات التي تعنى بذلك [</span>4.3.3<span dir="rtl">]</span></p>
</td>
</tr>
</tbody>
</table>
`,
  },
  'crit3-summary': {
    title: 'ملخص المعيار الثالث: البحث العلمي والإيفاد والإبتكار',
    content: `
<p><span dir="rtl">يعد البحث العلمي من الأساسيات التي يعتمد عليها مؤسسات التعليم لتحقيق التميز الأكاديمي، بالإضافة الى المساهمة في زيادة المعرفة. حيث يتوفر في برنامج بكالوريوس الاقتصاد والمصارف الإسلاميةرؤية ورسالة التي تتضمن توفير بيئة بحثية محفزة تدعم الإبتكار والإبداع. حيث يحرص برنامج الاقتصاد والمصارف الإسلاميةإستنادا على خطة كلية الشريعة وجامعة اليرموك على دعم الباحثين من خلال تقديم الدعم اللازم لإجراء البحوث ونشرها في المجلات العلمية المصنفة والمشاركة في المؤتمرات العلمية الدولية وتوفير قواعد بيانات الكترونية للإستفادة منها في المجال العلمي. وحرصا من برنامج بكالوريوس الاقتصاد والمصارف الإسلامية على العمل المستمر لتحسين البحث العلمي وتطوير قدرات أعضاء هيئة التدريس.</span></p>
<p><strong><span dir="rtl">الإستنتاجات والتوصيات المتعلقة بفعالية البحث العلمي للبرنامج الأكاديمي</span></strong></p>
<ul>
<li><p><span dir="rtl">تظهر النتائج الى أن القسم إتخذ إجراءات علمية وإدارية حكيمة في زيادة الإهتمام في البحث العلمي من خلال زيادة النشر العلمي مقارنة بالأعوام الأربع الإخيرة،.</span></p></li>
<li><p><span dir="rtl">تظهر نتائج هذا التقرير الى أن البحوث والكتب العلمية المنشورة في القسم قد ركزت على ما يلي:</span></p></li>
</ul>
<ul>
<li><p><span dir="rtl">تناولها وفق الأولويات البحثية الوطنية.</span></p></li>
<li><p><span dir="rtl">التنافسية بين برنامج الاقتصاد والمصارف الإسلامية والبرامج الأكاديمية في كلية الشريعة في جامعة اليرموك في تقديم البحوث العلمية ذات الجودة العالية في التصميم والمنهجية والتطبيق، والخروج بنتائج ذات قيمة عالية يمكن الإفادة منها.</span></p></li>
</ul>
`,
  },
  'crit4-intro': {
    content: `
<p><strong><span dir="rtl">(درجة التقويم الإجمالية: .......)</span></strong></p>
<p> <span dir="rtl">يمثل الطلبة محور العملية التعليمية وأساس نجاح المؤسسات الأكاديمية، حيث تسعى الجامعات إلى توفير بيئة تعليمية داعمة تضمن تمكينهم أكاديميًا ومهنيًا، وتعزز قدراتهم لتحقيق التميز في مختلف المجالات. ويشمل هذا المعيار مجموعة من المعايير الفرعية التي تهدف إلى تقديم الدعم الشامل للطلبة خلال مسيرتهم الدراسية.</span></p>
<p><span dir="rtl">(</span>4-1<span dir="rtl">): المعايير الفرعية للمعيار الرابع: الطلبة</span></p>
`,
  },
  'crit4-sub1': {
    content: `
<table>
<colgroup>
<col style="width: 100%">
</colgroup>
<tbody>
<tr class="odd">
<td><p><span dir="rtl">يوفر برنامج بكالوريوس الاقتصاد والمصارف الإسلامية منظومة متكاملة للإرشاد والتوجيه الأكاديمي، تتضمن أدلة إرشادية ونشرات توعوية، وتُسهم في تعزيز وعي الطلبة بمتطلبات الدراسة الجامعية. ويعتمد البرنامج سياسات واضحة ومُوثقة لدعم الطلبة وإرشادهم[</span>4<span dir="rtl">-</span>1<span dir="rtl">-</span>1<span dir="rtl">]، تشمل تهيئتهم للتفاعل مع بيئة التعلم من خلال الاطلاع على دليل الطالب[</span>4<span dir="rtl">-</span>1<span dir="rtl">-</span>2<span dir="rtl">]، والمشاركة في ورش تدريبية ولقاءات تعريفية [</span>4<span dir="rtl">-</span>1<span dir="rtl">-</span>3<span dir="rtl">]، إلى جانب الاستفادة من وسائط النشر الرسمية في الجامعة مثل الموقع الإلكتروني[</span>4<span dir="rtl">-</span>1<span dir="rtl">-</span>4<span dir="rtl">]، وبعض المقررات الدراسية، إضافة إلى اللقاءات المفتوحة مع عميد الكلية، وأعضاء هيئة التدريس، والطلبة القدامى، وتُتابَع فعالية الإرشاد الأكاديمي من خلال أدوات متنوعة، تشمل وجلسات فردية، وتقييمات جماعية، مثل تقويم الطلبة للمقررات الدراسية، والتغذية الراجعة حول الأنشطة اللامنهجية المقدمة ضمن البرنامج. [</span>4<span dir="rtl">-</span>1<span dir="rtl">-</span>5<span dir="rtl">]</span></p>
<p><span dir="rtl">يتوفر لدى برنامج بكالوريوس الاقتصاد والمصارف الإسلامية إجراءاتٍ واضحةً وموثقةً لخدمات الإرشادِ الأكاديمي والنفسي والمهني. حيث يقدم أعضاء الهيئة التدريسية في برنامج الاقتصاد والمصارف الإسلامية الارشادات الأكاديمية والتوجيهية والخطط الإرشادية [</span>4<span dir="rtl">-</span>1<span dir="rtl">-</span>6<span dir="rtl">]، كما يتم تقديم خدمات الإرشاد المهني لطلبة برنامج بكالوريوس الاقتصاد والمصارف الإسلامية بالتعاونِ مع عمادةِ شؤونِ الطلبةِ من خلالِ مكتبِ الإرشادِ الوظيفيِ. حيثُ يتمُّ متابعةُ الخريجينِ والتواصلِ معهم عبرَ ضابطِ الارتباطِ للاطلاعِ على الخدماتِ المقدمةِ لهم [</span>4<span dir="rtl">-</span>1<span dir="rtl">-</span>7<span dir="rtl">]، بالإضافة الى عقدُ دوراتٍ تدريبيةٍ وأيام وظيفية للطلابِ المتوقعِ تخرجهم من أجلِ تأهيلهم لسوقِ العملِ. ولتتبعِ تقدمِ الطلابِ يتم إجراءُ استبياناتٍ الخريجين وتحليل نتائج الاستبانات للوقوف على نقط الضعف والقوة وعمل خطط للتحسين. [</span>4<span dir="rtl">-</span>1<span dir="rtl">-</span>8<span dir="rtl">]</span></p>
<p><span dir="rtl">تتوفر في برنامج بكالوريوس الاقتصاد والمصارف الإسلاميةاجراءات واضحة وموثقة ومنتظمة ومعلنة لأصحاب العلاقة من أجل جمع المعلومات للكشف عن الطلبة المبدعين والمتفوقين وذوي الحاجات الخاصة، وتقديم المساعدة اللازمة لهم وتحفيزهم للإندماج في مجتمع الطلبة وتنمية مهارات التفكير والإتصال لديهم، وذلك من خلال توسيع برامج الدعم بحسب احتياجات كل فئة، لحاجة كل منها نوعا خاصا من البرامج. كَمَا تَتَمَيَّزُ هَذِهِ السِّيَاسَاتُ بِالوُضُوحِ وَالتَّوْثِيقِ وَالإِعْلَانِ لِجَمِيعِ أَطْرَافِ العَلَاقَةِ، وذلك من خلال مراجعة النماذج المخصصة لذلك والوثائق والإستبانات التي تتحرى عن مستوى الخدمات المقدمة للطلبة ذات العلاقة[</span>4<span dir="rtl">-</span>1<span dir="rtl">-</span>9<span dir="rtl">].</span></p>
<p><span dir="rtl">وتَتَوَفَّرُ فِي برنامج بكالوريوس الاقتصاد والمصارف الإسلامية إجْرَاءَاتٌ وَاضِحَةٌ وَمُوَثَّقَةٌ وَمُطَبَّقَةٌ وَمُعْلَنَةٌ لَدَى أَصْحَابِ العَلَاقَةِ، تَتَعَلَّقُ بالبرامج المساندة للطلبة لإكسابهم المهارات والكفايات اللازمة والتعاون لإنجاز أهدافهم، ومن الأمثلة على هذه البرامج عقد العديد من الدورات والورش التدريبية لإكساب الطلبة المهارات التقنية الحديثة ومهارات تطوير الذات وغيرها من المهارات الأكاديمية الأخرى. وتتم متابعة وتقييم هذه البرامج بشكل دوري من أصحاب العلاقة كتقييم الطلبة للورش التدريبية. [</span>4<span dir="rtl">-</span>1<span dir="rtl">-</span>10<span dir="rtl">]</span></p></td>
</tr>
</tbody>
</table>
`,
  },
  'crit4-sub2': {
    content: `
<table>
<colgroup>
<col style="width: 100%">
</colgroup>
<tbody>
<tr class="odd">
<td><p><span dir="rtl">يطبق برنامج بكالوريوس الاقتصاد والمصارف الإسلامية سياسات وإجراءات واضحة وموثقة ومعلنة لقبول الطلبة، استنادا على القرارات الصادرة من مجالس الحاكمية والقرارات الصادرة عن مجلس التعليم العالي[</span>4<span dir="rtl">-</span>2<span dir="rtl">-</span>1<span dir="rtl">]. كما يتوفر لدى برنامج بكالوريوس الاقتصاد والمصارف الإسلامية إجراءات واضحة للإستقبال الطلبة الجدد، اضافة لإجراءات تخص جامعة اليرموك، حيث يشرف البرنامج بالتنسيق مع عمادة القبول والتسجيل بمتابعة الطلاب الراغبين بالالتحاق بالبرنامج ومتابعتهم عند تسجيل المواد وذلك من خلال فرق الإستقبال التي يشكلها برنامج بكالوريوس الاقتصاد والمصارف الإسلامية ومساعدتهم في تسهيل أجراءات القبول والتسجيل، وتعريفهم بحقوقهم ومسؤولياتهم كتعليمات ضبط السلوك. [</span>4<span dir="rtl">-</span>2<span dir="rtl">-</span>2<span dir="rtl">]</span></p>
<p><span dir="rtl">ويتوفر لدى الجامعة المرافق الصحية اللازمة التي تفي بحاجة نسبة كبيرة من الطلبة وأعضاء هيئة التدريس، وتوفر الجامعة إرشادات وخدمات صحية كافية لإستخدام المرافق الصحية والتي يتم توثيقها بسجلات رسمية في المرافق الصحية، كما وتوجد أليات لقياس ومراجعة فعالية المرافق لصحية والخدمات الطبية المقدمة من قبل أصحاب العلاقة (الطلبة وأعضاء هيئة التدريس والعاملين)، كالنماذج واستبانة أراء الطلبة حول الخدمات المقدمة، وتحليل نتائج الاستبانات للوقوف على نقط الضعف والقوة وعمل خطط للتحسين. [</span><strong>4</strong><span dir="rtl">-</span><strong>2</strong><span dir="rtl">-</span><strong>3</strong><span dir="rtl">]</span></p>
<p><span dir="rtl">يقوم برنامج بكالوريوس الاقتصاد والمصارف الإسلامية بدعم الطلبة من خلال الإستفادة من المصادر التي توفرها كلية الشريعة وجامعة اليرموك من مصادر التعلم اللازمة للطلبة وتسهيلات استخدامها، حيث تتوافر في الجامعة مكتبة مجهزة على أعلى المستويات التقنية وتتوافر فيها خدمة الإنترنت والكثير من المصادر والكتب والدوريات[</span><strong>4</strong><span dir="rtl">-</span><strong>2</strong><span dir="rtl">-</span><strong>4</strong><span dir="rtl">]، وكذلك توفر خدمات مركز التعلم الإلكتروني الذي يساعد الطلبة في توظيف التعلم الإلكتروني والمصادر الإلكترونية والقاعات والمختبرات لقواعد البيانات والأجهزة الحاسوبية[</span><strong>4</strong><span dir="rtl">-</span><strong>2</strong><span dir="rtl">-</span><strong>5</strong><span dir="rtl">]، بالإضافة الى خدمات التصوير والطباعة واللوحات الإيضاحية وقاعات القراءة[</span><strong>4</strong><span dir="rtl">-</span><strong>2</strong><span dir="rtl">-</span><strong>6</strong><span dir="rtl">]. ويتم متابعة تقديم خدمات مصادر التعلم المقدمة للطلبة وتقييم فاعليتها من خلال إستطلاعات أراء الطلبة حول الخدمات المقدمة، وتحليل نتائج الاستبانات للوقوف على نقط الضعف والقوة وعمل خطط للتحسين. [</span><strong>4</strong><span dir="rtl">-</span><strong>2</strong><span dir="rtl">-</span><strong>7</strong><span dir="rtl">]</span></p>
<p><span dir="rtl">يعمل برنامج بكالوريوس الاقتصاد والمصارف الإسلامية على تقديم خدمات الإرشاد المهني وتقديم خدمات الدعم الوظيفي بالتعاونِ مع عمادةِ شؤونِ الطلبةِ من خلالِ مكتبِ الإرشادِ الوظيفيِ[</span><strong>4</strong><span dir="rtl">-</span><strong>2</strong><span dir="rtl">-</span><strong>8</strong><span dir="rtl">]. حيثُ يتمُّ مساعدة الطلبة في إيجاد فرص العمل ومتابعةُ الخريجينِ والتواصلِ معهم عبرَ ضابطِ الارتباطِ للاطلاعِ على الخدماتِ المقدمةِ لهم، بالإضافة الى عقدُ دوراتٍ تدريبيةٍ للطلابِ المتوقعِ تخرجهم من أجلِ تأهيلهم لسوقِ العملِ[</span><strong>4</strong><span dir="rtl">-</span><strong>2</strong><span dir="rtl">-</span><strong>9</strong><span dir="rtl">]. ولتتبعِ تقدمِ الطلابِ، وتتم متابعة ومراجعة وتقييم فعالية الخدمات المقدمة للطلبة بشكل موثق ودوري من خلال إجراءُ إستطلاعات لأراء أصحاب العلاقة (الطلبة وأرباب العمل) للخدمات الإرشادِية الأكاديميِة والدعم الوظيفي، وتحليل نتائج الاستبانات للوقوف على نقط الضعف والقوة وعمل خطط للتحسين. [</span><strong>4</strong><span dir="rtl">-</span><strong>2</strong><span dir="rtl">-</span><strong>10</strong><span dir="rtl">]</span></p>
<p><span dir="rtl">يعتمد برنامج بكالوريوس الاقتصاد والمصارف الإسلامية بتنفيذ رسالته نحو الطلبة وأعضاء هيئة التدريس وذلك بتطبيق مبدأ الشفافية والنزاهة بين الذكور والإناث من خلال وضع قواعد وشروط تكافؤ الفرص وتطبيقها لخدمة طلابها وأعضاء هيئة التدريس، وذلك من خلال توفر الفرص للطلبة من كلا الجنسين لتقييم المواد الدراسية[</span><strong>4</strong><span dir="rtl">-</span><strong>2</strong><span dir="rtl">-</span><strong>11</strong><span dir="rtl">]، بالإضافة الى الإجراءات المتبعة في تعيين إختيار أعضاء هيئة التدريس من الجنسين (الذكور والإناث) [</span><strong>4</strong><span dir="rtl">-</span><strong>2</strong><span dir="rtl">-</span><strong>12</strong><span dir="rtl">]، حيث يتم الإعلان عن الشواغر في المواقع الرسمية وإجراء المقابلات والتقارير اللازمة لذلك، بالإضافة الى توافر إجراءات موثقة لتقييم أعضاء هيئة التدريس ,وتوزيع النصاب التدريسي بشكل دوري. كما يتوفر في برنامج بكالوريوس الاقتصاد والمصارف الإسلامية القوانين والأنظمة والتعليمات المتعلقة بأعضاء هيئة التدريس والطلبة معممة ومطبقة ويتم الإلتزام بها في كل الإجراءات والقرارات لكلا الجنسين (الذكور والإناث).</span></p>
<p><span dir="rtl">كما ويتوفر إجراءات متساوية لكلا الجنسين في عملية إختيار الأفضل للمواقع الإدارية وتلتزم بالأنطمة والتعليمات عند إتخاذها القرار بخصوص أي مخالفة أو شكوى سواء كان متعلق بعضو هيئة التدريس أم الطلبة، وذلك تبعا للانظمة والتعليمات المتبعة والموثقة في كلية الشريعة وجامعة اليرموك. وتتم عملية متابعة هذه الإجراءات بشكل دوري وتتوافر أدلة متنوعة على ذلك. [</span>4<span dir="rtl">-</span>2<span dir="rtl">-</span>13<span dir="rtl">]</span></p>
<p><span dir="rtl">تتوفر في برنامج بكالوريوس الاقتصاد والمصارف الإسلامية تعليمات وإجراءات موثقة وواضحة وذلك من خلال المعلومات المتضمنة في دليل الطالب[</span><strong>4</strong><span dir="rtl">-</span><strong>2</strong><span dir="rtl">-</span><strong>14</strong><span dir="rtl">]، تبين نوعية الخدمات الإرشادية والأكاديمية المساندة للطلبة، وتشكل في برنامج بكالوريوس الاقتصاد والمصارف الإسلامية لجنة خاصة بمتابعة الطلبة الذين لديهم مشاكل أكاديمية وذلك بقرار من مجلس البرنامج. يقوم برنامج بكالوريوس الاقتصاد والمصارف الإسلامية بالكشف عن الطلبة المتعثرين وتحديد نسبتهم عن طريق الإمتحانات وملاحظات أعضاء هيئة التدريس والمرشد الأكاديمي. وتتوافر خطة في برنامج بكالوريوس الاقتصاد والمصارف الإسلامية لمتابعة الطلبة المتعثرين، وتعمل على تصميم البرامج الضرورية لدعم الطلبة وتلحقهم بها، مع المتابعة المستمرة لتطبيق هذه البرامج والحصول على التغذية الراجعة اللازمة لذلك، وعمل تقييم دوري لقياس مدى قدرتها على تحسين مستوى الطلاب المتعثرين وألية تطويرها. [</span>4<span dir="rtl">-</span>2<span dir="rtl">-</span>15<span dir="rtl">]</span></p></td>
</tr>
</tbody>
</table>
`,
  },
  'crit4-sub3': {
    content: `
<table>
<colgroup>
<col style="width: 100%">
</colgroup>
<tbody>
<tr class="odd">
<td><p><span dir="rtl">يوفر برنامج بكالوريوس الاقتصاد والمصارف الإسلامية قاعدة بيانات متكاملة تضم قوائم خريجيه من مختلف السنوات، بهدف متابعة أوضاعهم وتوثيق بياناتهم بشكل منظم في سجلات خاصة. ويحرص القسم على إبقاء قنوات التواصل مفتوحة مع الخريجين من خلال وسائل متعددة تشمل الهاتف، البريد الإلكتروني، ووسائل التواصل الاجتماعي[</span><strong>4</strong><span dir="rtl">-</span><strong>3</strong><span dir="rtl">-</span><strong>1</strong><span dir="rtl">]، مما يسهم في تعزيز الروابط المستمرة بينهم وبين الجامعة. كما ينفذ القسم استبانات دورية لقياس مدى رضا الطلبة المتوقع تخرجهم عن البرنامج والخدمات المقدمة، إضافة إلى استقصاء آراء المؤسسات التي يعمل بها خريجو التخصص حول مستوى خريجي القسم من حيث الكفاءة المهنية والمهارات العملية، وهو ما يساعد على رصد نقاط القوة ومجالات التطوير. كذلك يتم قياس مستوى رضا الخريجين أنفسهم عن الخدمات المقدمة لهم بهدف تحسين مخرجات البرنامج الأكاديمية والمهنية[</span><strong>4</strong><span dir="rtl">-</span><strong>3</strong><span dir="rtl">-</span><strong>2</strong><span dir="rtl">].</span></p>
<p><span dir="rtl">ومن جانب آخر، تولي الجامعة اهتمامًا خاصًا بتأهيل الكوادر المعنية بالإرشاد الوظيفي لضمان تقديم خدمات نوعية للطلبة. حيث يتم تدريب مدير مكتب الإرشاد الوظيفي في عمادة شؤون الطلبة بشكل دوري عبر دورات متخصصة في مجالات الإرشاد المهني، مهارات التواصل الفعّال، التخطيط الوظيفي، تحليل سوق العمل، وتقنيات التوظيف الحديثة. ويسهم هذا التدريب في رفع كفاءة المكتب ليتمكن من تصميم برامج تدريبية موجهة، وتقديم استشارات مهنية تتلاءم مع احتياجات الطلبة وتطلعاتهم المستقبلية. كما يساعد على تعزيز الشراكات مع جهات التوظيف وسوق العمل، بما يتيح فرصًا تدريبية ووظيفية مناسبة للطلبة، الأمر الذي يحقق أهداف الجامعة في تمكينهم وتأهيلهم للانخراط في سوق العمل بكفاءة وفاعلية عالية. [</span>4<span dir="rtl">-</span>3<span dir="rtl">-</span>3<span dir="rtl">]</span></p></td>
</tr>
</tbody>
</table>
`,
  },
  'crit4-sub4': {
    content: `
<table>
<colgroup>
<col style="width: 100%">
</colgroup>
<tbody>
<tr class="odd">
<td><p><span dir="rtl">تُعلن جامعة اليرموك بشكل مسبق عن شروط تقديم طلبات القبول ومواعيدها في جميع التخصصات والبرامج، بما في ذلك برنامج "الاقتصاد والمصارف الإسلامية"، كما يتم الإعلان عن المواعيد النهائية لتقديم الطلبات والوثائق المطلوبة، والتي تتضمن شروط القبول، مثل: الحد الأدنى للدرجات المطلوبة في المواد الأساسية والمؤهلات الأكاديمية اللازمة [</span>4<span dir="rtl">-</span>4<span dir="rtl">-</span>1<span dir="rtl">]. بالإضافة إلى ذلك، تقدم الجامعة كافة الشروط على موقعها الإلكتروني من خلال (رابط آلية القبول)</span></p>
<p><span dir="rtl">وذلك استنادًا إلى السياسة العامة لقبول الطلبة في الجامعات الأردنية، وفقًا لقانون التعليم العالي والبحث العلمي، والمعلنة على الموقع الرسمي للجامعة:</span></p>
<p><span dir="rtl">الطلبة الأردنيون (الرابط):</span></p>
<p><span dir="rtl">الطلبة الوافدون (الرابط):</span></p>
<p><span dir="rtl">ويتم طباعة دليل ارشادي مسبق لتوضيح أهداف البرنامج ورسالته وآلية وشروط القبول في جميع البرامج، بما في ذلك برنامج "الاقتصاد والمصارف الإسلامية". اضافة إلى ذلك، توفر الجامعة نماذج طلبات القبول الكترونيا لجميع البرامج، بما في ذلك برنامج "الاقتصاد والمصارف الإسلامية"، وتقديم الإرشادات اللازمة للطلبة لتسهيل عملية التقديم من خلال توافر عدد من المرشدين الأكاديميين ومن الطلبة.</span></p>
<p><span dir="rtl">ويشتمل موقع عمادة القبول والتسجيل على تفاصيل كاملة حول تعليمات الحد الأقصى لعدد الساعات المسموح بها للانتقال من مستوى الدبلوم (الشهادة الجامعية المتوسطة) إلى مستوى البكالوريوس، كما تتضمن التفاصيل جميع المواد الدراسية التي يجب أن يكون قد درسها الطالب في المؤهل السابق، من خلال ما يتم نشره على موقع القبول والتسجيل (الرابط):</span></p>
<p><span dir="rtl">الذي يشتمل على الشروط والمعايير اللازمة والمعلنة للالتحاق بالمؤهل، ليتمكن كل مرشح من معرفة الشروط ومدى انطباقها على حالته.</span></p>
<p><span dir="rtl">وتُعرض هذه التعليمات في الجامعة عبر موقع الجامعة ودليل الطالب، وتشمل الأهداف والمتطلبات الأكاديمية والإجراءات اللازمة للحصول على درجة البكالوريوس في تخصص "الاقتصاد والمصارف الإسلامية". كما يتم توفير تعليمات واضحة ومحددة لمنح درجة البكالوريوس للطلبة الذين يستوفون متطلبات التخرج.</span></p>
<p><span dir="rtl">ويتم أيضًا تحديد التعليمات التي يجب اتباعها لتحديد عدد الساعات المعتمدة ونقلها إلى المؤهل الحالي من خلال تعميم هذه التعليمات ونشرها في دليل الطالب وموقع عمادة القبول والتسجيل[</span>4<span dir="rtl">-</span>4<span dir="rtl">-</span>2<span dir="rtl">] ، ويتوفر على الموقع الرسمي للجامعة شروط التجسير والانتقال من تخصصات أخرى إلى تخصص "الاقتصاد والمصارف الإسلامية" (الرابط):</span></p>


<p><span dir="rtl">كما يتوفر في برنامج بكالوريوس الاقتصاد والمصارف الإسلامية أجراءات موثقة، وأليات عمل واضحة لتهيئة الطلبة وإرشادهم في مرحلة التسجيل، وتسهيل عملية توجيه الطلبة في إختيار الأنسب من المواد الدراسية الإستدراكية خلال مراحل سنوات الدراسة (المعلنة في دليل الطالب) [</span>4<span dir="rtl">-</span>4<span dir="rtl">-</span>3<span dir="rtl">]، ويتم الشرح لهم حول المواد التي يتم معادلتها أو مكافاتها من عدمه، وذلك لتحقيق الشمولية والعمق المعرفي للبرنامج، بالإضافة الى عقد الدورات الضرورية لصقل شخصياتهم وتنمية مهاراتهم، ورفع سويتهم المعرفية، ومتابعتهم الأكاديمية بما يضمن المامهم بالمتطلبات المعرفية والأكاديمية التي تتصف بالفاعلية والكفاءة خلال سنوات الدراسة. كما يعمل البرنامج على قياس فعالية هذه الأنشطة من خلال تحليل نتائج استقصاء آراء الطلبة حول الخطط الدراسية ومستوى رضاهم عن الخدمات المقدمة لهم؛ وذلك لتحسين المؤهل وتطويره. [</span><strong>4</strong><span dir="rtl">-</span><strong>4</strong><span dir="rtl">-</span><strong>4</strong><span dir="rtl">]</span></p>
<p><span dir="rtl">تتوفر في برنامج بكالوريوس الاقتصاد والمصارف الإسلامية سياسات وإجراءات موثقة ومعلنة ومطبقة للتقدم للبرنامج لانتقال الطلبة والإعتراف بالمقررات التي تم الإنتهاء منها من المؤسسات والبرامج الأخرى داخليا وخارجيا، ولمعادلة الساعات الدراسية، ويتوفر إجراءات واضحة وموثقة لمعادلة المواد الدراسية وبطريقة واضحة ومتسلسلة ويسهل تنفيذها، وتتم مراجعتها بشكل دوري ومنتظم، وبرنامج بكالوريوس الاقتصاد والمصارف الإسلاميةيلتزم بإجراءات كلية الشريعة وجامعة اليرموك، والقرارات الصادرة من وزارة التعليم العالي. [</span><strong>4</strong><span dir="rtl">-</span><strong>4</strong><span dir="rtl">-</span><strong>5</strong><span dir="rtl">]</span></p></td>
</tr>
</tbody>
</table>
`,
  },
  'crit4-sub5': {
    content: `
<table>
<colgroup>
<col style="width: 100%">
</colgroup>
<tbody>
<tr class="odd">
<td><p><span dir="rtl">يهدف برنامج بكالوريوس الاقتصاد والمصارف الإسلامية إلى إعداد كوادر متميزة تمتلك المهارات والمعرفة اللازمة للعمل بفعالية في بيئة الاقتصاد والمصارف الإسلامية المتطورة. ويسعى القسم إلى تمكين الطلبة من اكتساب فهم عميق لمجالات الاقتصاد والمصارف الإسلامية، وتطوير مهاراتهم العلمية والعملية ، وتعزيز قدراتهم البحث العلمي الرصين في مجال الاقتصاد والمصارف الإسلامية، وتم تصميم مخرجات التعلم في البرنامج بما يتوافق مع معايير هيئة الاعتماد وضمان الجودة [</span>4<span dir="rtl">-</span>5<span dir="rtl">-</span>1<span dir="rtl">].</span></p>
<p><span dir="rtl">ووُضعت خطة دراسية إرشادية واضحة توضح المخرجات المتوقعة لكل مقرر دراسي، مدعومة بمصفوفة متكاملة تُرتب المخرجات التعليمية بشكل منطقي ومرحلي. تتم متابعة هذه المخرجات بشكل مستمر من قبل اللجان الأكاديمية المختصة، مع اعتماد أدوات تقييم متنوعة . [</span>4<span dir="rtl">-</span>5<span dir="rtl">-</span>2<span dir="rtl">]</span></p>
<p><span dir="rtl">وخلال الأعوام الدراسية السابقة والحالية، خرج القسم أعدادًا من الطلبة محققين إنجازات أكاديمية ومهنية تعكس جودة البرنامج وقدرته على إعداد طلاب علم شرعي قادرين على مواكبة متطلبات المستجدات الشرعية المختلفة[</span>4<span dir="rtl">-</span>5<span dir="rtl">-</span>3<span dir="rtl">].</span></p>
<p><span dir="rtl">ويتم التحقق من فعالية خصائص الخريجين في برنامج بكالوريوس الاقتصاد والمصارف الإسلامية من خلال الإطلاع على نتائج اختبار الكفاءة الجامعية [</span>4<span dir="rtl">-</span>5<span dir="rtl">-</span>4<span dir="rtl">] وكذلك استطلاع أراء أصحاب العلاقة (الطلبة وأعضاء هيئة التدريس وأرباب العمل) [</span>4<span dir="rtl">-</span>5<span dir="rtl">-</span>5<span dir="rtl">].</span></p>
</td>
</tr>
</tbody>
</table>
`,
  },
  'crit4-summary': {
    title: 'ملخص المعيار الرابع: الطلبة',
    content: `
<p><span dir="rtl">يركز معيار الطلبة على ضمان جودة الخدمات والبرامج المقدمة لهم، باعتبارهم محور العملية التعليمية التعلمية، ويهدف إلى توفير بيئة تعليمية شاملة تدعم تنمية المهارات الأكاديمية والشخصية، وتلبي متطلبات سوق العمل. وفي هذا الإطار، يلتزم برنامج بكالوريوس الاقتصاد والمصارف الإسلاميةبتطبيق سياسات وإجراءات واضحة وعادلة في عمليات قبول الطلبة وتسجيلهم، مع مراعاة شروط الانتقال ومعادلة الشهادات والمقررات الدراسية، وتنفيذها بشفافية تامة، مدعومة بنشرات إلكترونية وإرشادية تثقيفية تسهم في توعية الطلبة وتوجيههم.</span></p>
<p><span dir="rtl">كما يحرص البرنامج على تقديم خدمات طلابية متكاملة تشمل الدعم الأكاديمي والإرشاد المهني والنفسي والوظيفي، إلى جانب تنظيم الأنشطة الطلابية المتنوعة التي تراعي احتياجات الطلبة وتوفر بيئة جامعية محفزة وشاملة. وفي سياق موازٍ، يعمل البرنامج على تقييم مدى مشاركة الطلبة في صنع القرار من خلال إشراكهم في اللجان الأكاديمية والأنشطة اللامنهجية، ويعتمد آليات تحليل منتظمة لقياس مستويات رضاهم عن جودة الخدمات الأكاديمية والتدريسية والبرامج المقدمة.</span></p>
<p><span dir="rtl">وتأكيداً على التزامه بالعدالة والشمولية، يوفر البرنامج بيئة تعليمية مهيأة للطلبة من ذوي الاحتياجات الخاصة، ويعمل على تلبية متطلباتهم لضمان دمجهم في المجتمع الأكاديمي والطلابي بصورة فاعلة. كما يتبع البرنامج إجراءات كلية الشريعة في ما يتعلق بمتابعة الخريجين وتأهيلهم لسوق العمل، والاستفادة من آرائهم وملاحظاتهم في تطوير البرامج الأكاديمية وتحسين جودتها. وتشير نتائج تقييمات الطلبة، كما ورد في الأدلة والشواهد المرفقة بالتقرير، إلى مستويات رضا إيجابية، تعكس كفاءة الخدمات المقدمة وفعالية البرنامج في تلبية تطلعات الطلبة وتطوير قدراتهم.</span></p>
`,
  },
  'crit5-intro': {
    content: `
<p><strong><span dir="rtl">(درجة التقويم الإجمالية: .......)</span></strong></p>
<p><span dir="rtl">يعتمد برنامج بكالوريوس الاقتصاد والمصارف الإسلاميةعلى تعزيز الشراكات المجتمعية والعلاقات الخارجية كأحد الركائز الأساسية التي تدعم رسالة البرنامج وتساهم في تلبية احتياجات المجتمع المحلي وسوق العمل. يسعى البرنامج إلى تطوير إجراءات وآليات واضحة وموثقة لمعرفة احتياجات سوق العمل والاحتياجات الوطنية، من خلال الدراسات والاستطلاعات الدورية، ومراجعة الأهداف والأنشطة والمخرجات المتوقعة، كما يتضمن البرنامج خطة واضحة لبناء جسور الثقة والتعاون مع المؤسسات المختلفة، وعقد اتفاقيات شراكة لتبادل الخبرات والاستفادة من المعلومات المتاحة لدى هذه الجهات في تطوير مخرجات البرنامج، بما يضمن مواءمتها مع متطلبات سوق العمل، ويعزز البرنامج إشراك أرباب العمل والمجتمع المحلي في تصميم المناهج والخطط الدراسية، إضافة إلى تقديم منح تعليمية للطلبة، وهو مؤشر على التعاون مع مؤسسات تعليمية ومجتمعية على المستوى الإقليمي.</span></p>
<p><span dir="rtl">ويهتم البرنامج بتفعيل الأنشطة المجتمعية من خلال لجنة خدمة المجتمع التي تُعنى بتنظيم ومتابعة هذه الأنشطة على مدار العام الدراسي، ويشجع أعضاء هيئة التدريس والطلبة على المشاركة في برامج تدريبية واستشارية تخدم المجتمع، كما يطبق البرنامج السياسات والإجراءات المعتمدة من كلية الشريعة وجامعة اليرموك لضمان توثيق ومتابعة جميع الاتفاقيات والأنشطة المجتمعية بشكل دوري، ويجري تحليل أثر هذه الأنشطة بما يعزز فعالية الخدمات المجتمعية المقدمة.</span></p>
<p><span dir="rtl">كما يسعى البرنامج إلى تعزيز البعد الدولي من خلال اتفاقيات التبادل الطلابي والأكاديمي مع جامعات عالمية، لتبادل الخبرات والمعارف الأكاديمية، وتطوير التجارب العملية للطلبة، ورفع مستوى مهاراتهم المهنية، ويدعم البرنامج مشاركة أعضاء هيئة التدريس في مشاريع بحثية مشتركة على المستوى المحلي والدولي، والأنشطة المجتمعية، والتحكيم والتحرير في الدوريات العلمية، بالإضافة إلى الانخراط في الجمعيات العلمية المتخصصة، بما يعزز حضور البرنامج في المجال الشرعي والعلمي على المستويين المحلي والدولي.</span></p>
<p><span dir="rtl">ويظهر من خلال التحليل السنوي للبرنامج أن جهوده في هذا المجال شكلت نموذجًا يحتذى به، حيث حقق البرنامج إنجازات واضحة في التعاون مع الجهات الحكومية والخاصة، انعكست إيجابًا على المجتمع المحلي وعلى السمعة الأكاديمية للجامعة، وقد ساهمت هذه الجهود في تعزيز التفاعل مع المجتمع، من خلال عقد ندوات وورش عمل، والمشاركة في المحاضرات التفاعلية الإلكترونية، ودعم برامج التبادل الأكاديمي والطلابي، بما يعزز التواصل والتعاون بين الجامعة والمجتمع على المستوى المحلي والدولي.</span></p>
<p><span dir="rtl">وبذلك يبرهن برنامج بكالوريوس الاقتصاد والمصارف الإسلاميةعلى التزامه بمسؤوليته المجتمعية، مؤكداً دوره الريادي في بناء جسور التواصل والتعاون بين الجامعة والمجتمع المحلي والدولي، وتحقيق التكامل بين مخرجات البرنامج الأكاديمية ومتطلبات سوق العمل، مع تعزيز مشاركة الطلبة وأعضاء هيئة التدريس في خدمة المجتمع وتطوير مهاراتهم المهنية والعلمية.</span></p>
<p><span dir="rtl">الشكل (</span>5<span dir="rtl">-</span>1<span dir="rtl">): المعايير الفرعية للمعيار الخامس: الشراكة المجتمعية والعلاقات الخارجية</span></p>
`,
  },
  'crit5-sub1': {
    content: `
<table>
<colgroup>
<col style="width: 100%">
</colgroup>
<tbody>
<tr class="odd">
<td><p><span dir="rtl">انسجامًا مع رؤية برنامج الاقتصاد والمصارف الإسلامية، وترجمة لرسالته، يسعى البرنامج إلى تفعيل شراكاته المجتمعية والتي تسهم في تنمية المجتمع المحلي وترفد سوق العمل بكفاءات قادرة على تطوير وتحسين المجتمع وسوق العمل. ويتوافر في برنامج بكالوريوس الاقتصاد والمصارف الإسلامية إجراءات وآليات واضحة وموثقة وفعالة لمعرفة احتياجات سوق العمل والإحتياجات الوطنية، وذلك من خلال الدراسات والإستطلاعات التي يجريها البرنامج لتحديد احتياجات مؤسسات المجتمع ذات العلاقة، ولقياس المؤشرات المرتبطة بالخدمات التي يمكن أن تقدمها للمجتمع المحلي. حيث تتضمن خطة البرنامج بالعديد من الخطوات كدراسة الإحتياجات والأهداف والمخرجات المتوقعة والأنشطة المرتبطة بها وإستراتيجيات تطبيقها[</span>5<span dir="rtl">-</span>1<span dir="rtl">-</span>1<span dir="rtl">]. حيث تتم مراجعة هذه الأليات بشكل دوري وموثق ويتم متابعتها وتقييمها من خلال العديد من الأدوات وإستطلاعات الرأي لأصحاب العلاقة كالطلبة وأعضاء هيئة التدريس وأرباب العمل. [</span>5<span dir="rtl">-</span>1<span dir="rtl">-</span>2<span dir="rtl">]</span></p>
<p><span dir="rtl">يتوفر في برنامج بكالوريوس الاقتصاد والمصارف الإسلامية خطة واضحة وموثقة منسجمة مع رسالة كلية الشريعة وسياسة جامعة اليرموك، والتي تضمنت مجالا من أجل بناء جسور الثقة والتعاون مع المؤسسات والجهات المختلفة، وعقد اتفاقيات تعاون لتعزيز التعاون وتوجيه الجهود نحو نتائج أكثر فاعلية في تعزيز دور برنامج بكالوريوس الاقتصاد والمصارف الإسلاميةفي تنمية المجتمع وتقدمه، والإستفادة من الخبرات والمعلومات المتوافرة لدى هذه المؤسسات في تطوير وتحديد مخرجات البرنامج. [</span>5<span dir="rtl">-</span>1<span dir="rtl">-</span>3<span dir="rtl">]</span></p>
<p><span dir="rtl">يشكل برنامج بكالوريوس الاقتصاد والمصارف الإسلامية بعدد من الفعاليات المتعلقة بخدمة المجتمع[</span>5<span dir="rtl">-</span>1<span dir="rtl">-</span>4<span dir="rtl">]، كما ويركز البرنامج على إشراك المجتمع المحلي من خلال أرباب العمل في تصميم المؤهل وتعديل الخطط الدراسية من أجل رفد سوق العمل بخريجين يمتلكون المعرفة والمهارة والكفاية للإسهام في تطوير وتحسين سوق العمل المستقبلي، وتوفير المنح لاستقطاب عدد من الطلبة لدراسة تخصص الاقتصاد والمصارف الإسلامية، وهذا مؤشر على التعاون مع مؤسسات مجتمعية وتعليمية على المستوى الإقليمي. [</span>5<span dir="rtl">-</span>1<span dir="rtl">-</span>5<span dir="rtl">]</span></p>
<p><span dir="rtl">يتبع برنامج بكالوريوس الاقتصاد والمصارف الإسلامية إجراءات واضحة ومعلنة وموثقة في محاضر البرنامج، لغاية مراجعة الأليات والتعليمات المتعلقة بحاجات سوق العمل ومدى ارتباطها بمخرجات البرنامج، وتتم هذه المراجعة بشكل دوري وسنوي بمشاركة أصحاب العلاقة (الطلبة، أعضاء هيئة التدريس وأرباب العمل). كما وتتوفر مصفوفة ارتباط توضح مواءمة مخرجات التعلم لبرنامج بكالوريوس الاقتصاد والمصارف الإسلامية مع متطلبات وحاجات سوق العمل، ويظهر فيها تطابق ومخرجات البرنامج. [</span>5<span dir="rtl">-</span>1<span dir="rtl">-</span>6<span dir="rtl">]</span></p></td>
</tr>
</tbody>
</table>
`,
  },
  'crit5-sub2': {
    content: `
<table>
<colgroup>
<col style="width: 100%">
</colgroup>
<tbody>
<tr class="odd">
<td><p><span dir="rtl">يتوفر لدى برنامج بكالوريوس الاقتصاد والمصارف الإسلامية مستمدة من جامعة اليرموك سياسات وإجراءات موثقة ومعلنة في موقع الجامعة للإتفاقيات التي عقدت مع المؤسسات الأخرى في مجال خدمة المجتمع، والتي تتم مراجعتها بشكل دوريكما ويلتزم برنامج بكالوريوس الاقتصاد والمصارف الإسلامية بالسياسات التي أقرها مجلس العمداء بالجامعة [</span>5<span dir="rtl">-</span>2<span dir="rtl">-</span>1<span dir="rtl">]. ويشجع برنامج بكالوريوس الاقتصاد والمصارف الإسلامية أعضاء هيئة التدريس والطلبة للمشاركة في أنشطة خدمة المجتمع والتي تتم مراجعتها بشكل دوري وموثقة في التقرير السنوي للبرنامج [</span>5<span dir="rtl">-</span>2<span dir="rtl">-</span>2<span dir="rtl">]، ويشجع برنامج بكالوريوس الاقتصاد والمصارف الإسلامية أعضاء هيئة التدريس والطلبة في تنفيذ خطة الأنشطة المجتمعية، وتضع الحوافز التي تشجعهم على تحقيق إنجازات في هذا المجال، والتي يمكن الإستعانة بها في تقييم الأثر ووضع خطط جديدة. [</span>5<span dir="rtl">-</span>2<span dir="rtl">-</span>3<span dir="rtl">]</span></p>
<p><span dir="rtl">يحرص برنامج بكالوريوس الاقتصاد والمصارف الإسلاميةعلى إجراء دراسات وبحوثٍ متعلقة بالتنمية المستدامة للمجتمع، منها البحوث التي تم اعدادها من قبل أعضاء هيئة التدريس بالبرنامج والتي ساهمت في ملائمة مخرجات البرنامج لإحتياجات سوق العمل ومتطلبات العصر، والتي ترفد مجال خدمة المجتمع كما هو مبين في التقارير السنوية للبرنامج. [</span>5<span dir="rtl">-</span>2<span dir="rtl">-</span>4<span dir="rtl">]</span></p>
<p><span dir="rtl">يتوفر لدى برنامج بكالوريوس الاقتصاد والمصارف الإسلامية اتفاقيات للتبادل الطلابي مع جامعات عالمية، حيث يطبق البرنامج سياسات جامعة اليرموك في عقد اتفاقيات ثنائية مع جامعات عالمية، للإطلاع على خبراتهم والإستفادة منها في تطوير التجارب الأكاديمية للطلبة والتعرف على خبراتهم في برامج التبادل الطلابي، حيث يتم متابعة هذه الإتفاقيات وتقديم التقرير اللازم حيالها وقياس الأثر والإستفادة منها في خطط التطوير. حيث يتوفر أدلة موثقة ومنتظمة على ذلك. [</span>5<span dir="rtl">-</span>2<span dir="rtl">-</span>5<span dir="rtl">]</span></p>
<p><span dir="rtl">يحرص برنامج بكالوريوس الاقتصاد والمصارف الإسلاميةعلى تشجيع أعضاء هيئة التدريس في البرنامج على المشاركة في المشاريع البحثية على المستوى المحلي والعالمي، كما يتوفر لدى برنامج بكالوريوس الاقتصاد والمصارف الإسلامية العديد أعضاء هيئة التدريس الذين يشتركون في عقد الانشطة المجتمعية مع المؤسسات المختلفة[</span>5<span dir="rtl">-</span>2<span dir="rtl">-</span>6<span dir="rtl">] وتحكيم وتحرير الدوريات العلمية المحلية والدولية، بالإضافة الى عضويات في جمعيات علمية في مجالات تخصصاتهم [</span>5<span dir="rtl">-</span>2<span dir="rtl">-</span>7<span dir="rtl">]</span></p>
</td>
</tr>
</tbody>
</table>
`,
  },
  'crit5-summary': {
    title: 'ملخص المعيار الخامس: الشراكة المجتمعية والعلاقات الخارجية',
    content: `
<p><span dir="rtl">تُعد خدمة المجتمع والعلاقات الخارجية أحد المرتكزات الرئيسة التي تعتمد عليها المؤسسات التعليمية لتوجيه برامجها الأكاديمية ومواكبة التطورات المتسارعة في العالم، إلى جانب دورها في تلبية متطلبات سوق العمل وتعزيز مكانة الجامعات في التصنيفات المحلية والدولية. وانطلاقًا من هذا الفهم، يولي برنامج بكالوريوس الاقتصاد والمصارف الإسلاميةأهمية كبرى لهذا المعيار، حيث يعمل على التخطيط وتنفيذ العديد من الأنشطة المجتمعية، فضلاً عن إبرام الاتفاقيات الأكاديمية مع مؤسسات محلية ودولية.</span></p>
<p><span dir="rtl">ومن خلال التحليل السنوي الذي يقوم به البرنامج، يتضح أن جهوده في هذا المجال شكّلت نموذجًا يحتذى به لبقية البرامج الأكاديمية في الكلية، نظرًا لتنوع الأنشطة المجتمعية وجودتها، إضافة إلى الاتفاقيات المبرمة مع مختلف المؤسسات. ويظهر التقرير من خلال البيانات والجداول والإحصاءات المرفقة أن البرنامج قد حقق إنجازات بارزة في مجال التعاون مع الجهات الحكومية والخاصة، وهو ما انعكس إيجابًا على المجتمع المحلي وعلى السمعة الأكاديمية للجامعة.</span></p>
<p><span dir="rtl">وقد سعى البرنامج ضمن معيار خدمة المجتمع والعلاقات الخارجية إلى تحقيق الأهداف التالية:</span></p>
<ul>
<li><p><span dir="rtl">تشكيل لجنة لخدمة المجتمع والعلاقات الخارجية، وتحديد مهامها ومسؤولياتها بشكل واضح ومنهجي.</span></p></li>
<li><p><span dir="rtl">تعزيز التواصل مع الجهات المختلفة من خلال عقد الاجتماعات التوجيهية الهادفة، واللقاءات الاجتماعية، والاجتماعات غير الرسمية التي تسهم في بناء شبكة علاقات مؤسسية فاعلة.</span></p></li>
<li><p><span dir="rtl">زيادة التفاعل مع الكلية والجامعة عبر عضوية أعضاء هيئة التدريس في اللجان المختلفة على مستوى الجامعة، بما يعزز تكامل الجهود الأكاديمية والإدارية.</span></p></li>
<li><p><span dir="rtl">تنظيم ندوات وورش عمل متنوعة تخدم القضايا الشرعية والمجتمعية الراهنة، وتفتح المجال أمام الطلبة وأفراد المجتمع للتفاعل المباشر.</span></p></li>
<li><p><span dir="rtl">المشاركة في المحاضرات التفاعلية الإلكترونية الموجهة لدول عربية شقيقة عبر منصات التعلم عن بُعد، بما يرسخ البعد الإقليمي والدولي للبرنامج.</span></p></li>
<li><p><span dir="rtl">المساهمة في عضوية اللجان والجمعيات والمجلات العلمية، بما يعزز حضور البرنامج في البحث العلمي والشرعي على المستويين المحلي والعربي.</span></p></li>
<li><p><span dir="rtl">تشجيع المشاركة في برامج التبادل الأكاديمي والطلابي التي تدعم تبادل الخبرات والمعارف، وتفتح آفاقًا جديدة أمام الطلبة وأعضاء هيئة التدريس.</span></p></li>
</ul>
`,
  },
  'crit6-intro': {
    content: `
<p><strong><span dir="rtl">(درجة التقويم الإجمالية: .......)</span></strong></p>
<p><span dir="rtl">يعتمد برنامج بكالوريوس الاقتصاد والمصارف الإسلاميةعلى سياسات وإجراءات واضحة ومحددة لضمان الجودة ونشر ثقافتها بما يتوافق مع سياسات جامعة اليرموك، ويتابع البرنامج بشكل مستمر احتياجاته التطويرية، بالتعاون مع وحدة التطوير وضمان الجودة، التي تقوم بتنفيذ عمليات الجودة والتأكد من سير جميع العمليات الأكاديمية والإدارية وفق المعايير الوطنية والدولية، وقد ساهم هذا النهج في حصول الجامعة على تجديد شهادة</span> ISO 9001:2015 <span dir="rtl">لعام</span> 2022<span dir="rtl">-</span>2025<span dir="rtl">، كما تم تسكين برنامج بكالوريوس الاقتصاد والمصارف الإسلاميةوفق السياسات والآليات المطلوبة، ويشارك أعضاء هيئة التدريس بفاعلية في جميع مهام إدارة الجودة، بما في ذلك حضور ورش ودورات تدريبية متخصصة، ونشر ثقافة الجودة بين جميع الأطراف ذات العلاقة، مع توفير الأدوات اللازمة لتقييم فاعلية هذه الجهود.</span></p>
<p><span dir="rtl">ويعتمد البرنامج على آليات فعّالة لمتابعة عملية التقييم بشكل مستمر، تشمل تقييم المدخلات، والمخرجات، والعمليات التعليمية، بما في ذلك آراء الطلبة، وأرباب العمل، وتقييم أعضاء هيئة التدريس، وفعالية البيئة التعليمية الإلكترونية، ويولي البرنامج اهتمامًا خاصًا بالتغذية الراجعة، حيث يتم تحليل نتائج تقييم الطلبة وأعضاء هيئة التدريس والخريجين وأصحاب العمل، لاستخلاص توصيات تحسين مستمرة في المناهج والخطط الدراسية والعملية التعليمية بشكل عام. كما يطبق البرنامج استبيانات دورية لتقييم مدى تحقق مخرجات التعلم وملاءمتها لمتطلبات سوق العمل، ويقوم بإعداد خطط تطوير مستندة إلى البيانات المجمعة.</span></p>
<p><span dir="rtl">كما يولي البرنامج اهتمامًا كبيرًا بالتدقيق الداخلي والخارجي، لضمان الالتزام بمعايير الجودة الوطنية والدولية، ويوجد فريق متخصص في التدقيق الداخلي يقوم بتقييم الأداء التعليمي والإداري، ومراجعة تحقيق مخرجات التعلم ومدى توافقها مع الأهداف الاستراتيجية للبرنامج، أما التدقيق الخارجي، فيهدف إلى التحقق من مطابقة البرنامج لمتطلبات الاعتماد الأكاديمي، وتعزيز سمعته على المستوى المحلي والدولي، وتطوير المناهج والخطط الدراسية وفقًا لمخرجات التدقيق.</span></p>
<p><span dir="rtl">كما يطبق البرنامج مراجعات دورية لضمان استمرارية الحاجة للمؤهل، ومراجعة الخطة الدراسية، وتطوير استراتيجيات التدريس لمواكبة المستجدات التقنية والتعليمية، وتشمل هذه المراجعات تقييم أداء أعضاء هيئة التدريس، وقياس تحقق مخرجات التعلم باستخدام أدوات متنوعة مثل الاختبارات والمشاريع والتقارير، لضمان مطابقتها لمتطلبات الإطار الوطني، وتتم متابعة نتائج المراجعات وتنفيذ التوصيات بشكل دوري لضمان التحسين المستمر للبرنامج.</span></p>
<p><span dir="rtl">ويعتمد البرنامج أيضًا على المقارنة المرجعية مع برامج مماثلة في كليات الشريعة بالجامعات المحلية والإقليمية والدولية، وتشمل هذه المقارنات مراجعة المناهج واستراتيجيات التدريس، وتحليل الفجوات، وتحديد مجالات التحسين، ويتم جمع البيانات وتحليلها باستخدام أدوات منهجية مثل تحليل</span> SWOT<span dir="rtl">، لاستنتاج نقاط القوة والضعف، وتطبيق التوصيات على السياسات والخطط الدراسية والممارسات المستقبلية للبرنامج.</span></p>
<p><span dir="rtl">في المجمل، يعكس برنامج بكالوريوس الاقتصاد والمصارف الإسلاميةالتزامه القوي بمعايير التقييم الذاتي والتطوير المستمر من خلال متابعة دقيقة للعمليات الأكاديمية والإدارية، واستثمار التغذية الراجعة، وتفعيل التدقيق الداخلي والخارجي، واعتماد المقارنات المرجعية.</span></p>
<p><span dir="rtl">الشكل (</span>6<span dir="rtl">-</span>1<span dir="rtl">): المعايير الفرعية للمعيار السادس: التقييم الذاتي والتطوير المستمر</span></p>
`,
  },
  'crit6-sub1': {
    content: `
<table>
<colgroup>
<col style="width: 100%">
</colgroup>
<tbody>
<tr class="odd">
<td><p><span dir="rtl">يتوفر لدى برنامج بكالوريوس الاقتصاد والمصارف الإسلاميةسياسات وإجراءات واضحة ومحددة لضمان الجودة ونشر ثقافتها وبما يتفق وسياسات الجامعة؛ حيث يجري البرنامج متابعة مستمرة لإحتياجات البرنامج وتندرج تحت سياسات جامعة اليرموك، كما تتميز هذه السياسات بالوضوح ويتم الإعلان عنها لأصحاب العلاقة [</span>6<span dir="rtl">-</span>1<span dir="rtl">-</span>1<span dir="rtl">]. كما ويشارك برنامج برنامج بكالوريوس الاقتصاد والمصارف الإسلامية من خلال عميد الكلية ومساعدته لشؤون الجودة في مراجعة نظام الجودة ومؤشراته ومتابعته من خلال التعاون مع مركز الاعتماد وضمان الجودة والتميز، التي تقوم بدورها بتنفيذ عمليات الجودة والتأكد من سير جميع العمليات الأكاديمية والإدارية في الجامعة حسب الأسس والمعايير الموضوعة من قبل وزارة التعليم العالي، وذلك من خلال آليات واضحة. [</span>6<span dir="rtl">-</span>1<span dir="rtl">-</span>2<span dir="rtl">]</span></p>
<p><span dir="rtl">وتشكل في كلية الشريعة لجنة خاصة في بداية كل عام دراسي، وذلك بقرار من مجلس البرنامج، وتهتم اللجنة بجميع الأمور المتلعقة بالتطوير وضمان الجودة مثل آلية تقويم البرامج من خلال مراجعة وتطوير خطة البرنامج والخطة الدراسية، وآلية إعداد الامتحانات ورصد النتائج وتحليلها، وآلية تقويم العملية التدريسية إلكترونيًا، كما هو موضح من خلال دليل الجودة. وذلك ضمن إجراءات واضحة وموثقة ويتم متابعتا وتقييمها بشكل دوري من أجل تحقيق أهداف البرنامج. كما وتشارك لجنة الجودة في كلية الشريعة في جامعة اليرموك بفاعلية في تنفيذ خطط الجودة ومتابعتها، حيث تعتبر هذه الاجراءات جزاء من الاجراءات المتبعة على مستوى الجامعة، حيث حصلت الجامعة على تجديد شهادة الآيزو</span> 9001:2015 <span dir="rtl">لمدة</span> 3 <span dir="rtl">أعوام (</span>5/7/2022<span dir="rtl">-</span>23/5/2025<span dir="rtl">)، بالإضافة إلى حصولها على شهادة الاعتماد البريطاني، كما تم تسكين برنامج الاقتصاد والمصارف الإسلامية، حيث قامت الكلية بتسكين البرامج الأكاديمية وعملت بالسياسات والآليات المطلوبة للتسكين. [</span>6<span dir="rtl">-</span>1<span dir="rtl">-</span>2<span dir="rtl">]</span></p>
<p><span dir="rtl">تتوفر في برنامج بكالوريوس الاقتصاد والمصارف الإسلاميةآليات واضحة ومعلنة وموثقة في محاضر المجالس الحاكمية لغايات التحقق من نتاجات التعلم وموءامتها لحاجات ومتطلبات سوق العلم المحلي والدولي، وتتم هذه المراجعة بشكل دوري وسنويًا من قبل أصحاب العلاقة (الطلبة وأعضاء هيئة التدريس وأرباب العمل) وغيرها من الشواهد والأدلة من أجل إجراء التحسين المستمر عليها وفق ما تستدعيه الحاجة. [</span>6<span dir="rtl">-</span>1<span dir="rtl">-</span>3<span dir="rtl">]</span></p>
<p><span dir="rtl">ويهتم برنامج بكالوريوس الاقتصاد والمصارف الإسلاميةعلى مشاركة أعضاء هيئة التدريس في البرنامج بكافة الأمور المتعلقة في إدارة ضمان الجودة، ويتم تشكيل فريق من أعضاء البرنامج ويتم تكليفهم بالعديد من المسؤوليات والمهام بطريقة واضحة ومعلنة وموثقة، وذلك من أجل تنفيذ الخطة والتطوير المستمر بالإضافة الى نشر ثقافة الجودة بالبرنامج، حيث يتم متابعة بشكل دوري من أجل التطوير والتحسين المستمر، وهذا موثق في محاضر اجتماعات اللجنة. كما ويشارك أعضاء برنامج بكالوريوس الاقتصاد والمصارف الإسلاميةفي عقد وحضور ورشات ودورات تدريبية متخصصة لرفع مستوى وعي العاملين، وهذا يتمثل في: برنامج تطوير قدرات أعضاء الهيئة التدريسية، وبرنامج تهيئة أعضاء هيئة التدريس الجدد في الجامعة، والتأكد من فعالية البرامج من خلال أدوات تقييم خاصة بها. [</span>6<span dir="rtl">-</span>1<span dir="rtl">-</span>4<span dir="rtl">]</span></p>
<p><span dir="rtl">يحرص برنامج بكالوريوس الاقتصاد والمصارف الإسلاميةممثلا بلجنة الجودة بالعمل ضمن منهجية واضحة وموثقة على نشر ثقافة الجودة في البيئة الأكاديمية وما يمثلها من أعضاء هيئة التدريس والطلبة في الجامعة، من خلال تعميم الدراسات والمنشورات المتعلقة بلجنة الجودة في البرنامج، وهناك أدلة وشواهد للتأكد من فعالية عمل لجنة الجودة وذلك من خلال أدوات تقييم خاصة بها. [</span>6<span dir="rtl">-</span>1<span dir="rtl">-</span>5<span dir="rtl">]</span></p>
<p><span dir="rtl">ويتوفر في برنامج بكالوريوس الاقتصاد والمصارف الإسلاميةإجراءات واضحة ومعلنة بالتعاون مع إجراءات كلية الشريعة وعمادة شؤون الطلبة، لغايات التوعية الطلابية للمساهمة في المحافظة على البيئة الصحية، ومساهمتها أيضا في نشر الوعي بين الطلبة وأعضاء هيئة التدريس من أثار التدخين وأضراره، ويتم ذلك من خلال المنشورات والمشاريع التي يقوم بها الطلبة، ويوجد في الجامعة أدلة وشواهد لقياس فعالية إجراءات التوعية الطلابية. [</span>6<span dir="rtl">-</span>1<span dir="rtl">-</span>6<span dir="rtl">]</span></p></td>
</tr>
</tbody>
</table>
`,
  },
  'crit6-sub2': {
    content: `
<table>
<colgroup>
<col style="width: 100%">
</colgroup>
<tbody>
<tr class="odd">
<td><p><span dir="rtl">يتوفر في برنامج بكالوريوس الاقتصاد والمصارف الإسلاميةأليات معينة وموثقة لمتابعة عملية تقييم البرنامج بشكل مستمر، ويتم تحديد المعايير والمقاييس التي ستستخدم للتقييم بشكل فعال ومستمر، حيث يقوم البرنامج بتقييم شامل للعملية التعليمية من خلال تقييم المدخلات، والمخرجات، والعمليات، المتمثلة في: (تقييم آراء الطلبة، وأرباب العمل، وتوفير بيئة تعليمية مناسبة، وتقييم أعضاء هيئة التدريس، وتقييم العملية التعليمية الإلكترونية). [</span>6<span dir="rtl">-</span>2<span dir="rtl">-</span>1<span dir="rtl">]</span></p>
<p><span dir="rtl">ولدى البرنامج إجراءات واضحة للاستفادة من التغذية الراجعة في التحسين المستمر وهي إجراءات مطبقة على نطاق واسع، ويتخللها برامج تدريبية متعلقة بتحسين مستوى الجودة، ويقوم البرنامج بالمراجعات التي تغطي مجالات العمل في الكلية بهدف التحسين، وذلك من خلال نتائج التقييمات المتعددة مثل: تقييم برامج التهيئة، وتقييم البرامج الأكاديمية، وأنموذج تقييم المساقات من قبل الطلبة، بالإضافة إلى تقييم فاعلية العملية التعليمية الإلكترونية من وجهة نظر الطلبة، وأعضاء هيئة التدريس، وتقييم مخرجات التعلم من وجهة نظر أعضاء هيئة التدريس، وتقييم الطالب المتدرب لمؤسسة التدريب، بحيث يتم مناقشة النتائج من خلال اجتماعات مجلس برنامج بكالوريوس الاقتصاد والمصارف الإسلاميةومجلس الكلية. [</span>6<span dir="rtl">-</span>2<span dir="rtl">-</span>2<span dir="rtl">]</span></p>
<p><span dir="rtl">ويتوفر في برنامج بكالوريوس الاقتصاد والمصارف الإسلاميةأليات واضحة ومعلنة من أجل متابعة تقييم مخرجات العملية التعليمية لمواكبة صفات الخريجين بشكل دوري، وذلك من خلال إجراء مسح للخريجين لتقييم مدى تحقق مخرجات المؤهل بطريقة غير مباشرة؛ وذلك من خلال جمع المعلومات حول وظائفهم الحالية، ومدى تطبيقهم للمعارف والمهارات التي اكتسبوها من المؤهل، ومن خلال استشارات مستقلة من ذوي الاختصاص والخبرة، تتمثل بالتواصل مع أصحاب العمل للحصول على تقييماتهم وآرائهم حول أداء الخريجين، ومدى تحقق مخرجات المؤهل بطريقة غير مباشرة.كما ويجري برنامج بكالوريوس الاقتصاد والمصارف الإسلامية استطلاع للرأي وأخذ التغذية الراجعة من الجهات ذات العلاقة، حيث طبق البرنامج إجراءات واضحة وملاءمة لتقييم رضا الخريجين وأرباب العمل والخبراء عنها مخرجات التعلم ومواكبتها لصفات الخريجين. ويحرص برنامج بكالوريوس الاقتصاد والمصارف الإسلاميةعلى إعداد خطة تحسينية فعالة للبرنامج ومخرجاته وذلك من خلال متابعة كافة الأمور المتعلقة بالتقييمات التي يجريها على مخرجات البرنامج وادائه بشكل عام، ويتم تحليل نتائج التقييمات بعناية من خلال استخدام تحليل البيانات؛ لتحسين جودة التدريس، وتطوير خطط التدريب المستقبلية. [</span>6<span dir="rtl">-</span>2<span dir="rtl">-</span>3<span dir="rtl">]</span></p></td>
</tr>
</tbody>
</table>
`,
  },
  'crit6-sub3': {
    content: `
<table>
<colgroup>
<col style="width: 100%">
</colgroup>
<tbody>
<tr class="odd">
<td><p><span dir="rtl">يتوفر في برنامج بكالوريوس الاقتصاد والمصارف الإسلاميةكما في كلية الشريعة في جامعة اليرموك أليات واضحة ومعلنة للتدقيق الداخلي والخارجي للتأكد من مدى تنفيذ نظام إدارة الجودة ومدى مطابقته للنظام الوطني والدولي، وضمان المحافظة عليه وتحسينه. حيث تتوفر لجنة خاصة في الجامعة (لجنة التدقيق الداخلي للجودة) تقوم بتحديد الأهداف الخاصة بالتدقيق الداخلي والخارجي ونطاق عملها وتحديد الأنشطة والمهام التي يجب القيام بها، وتوفير نماذج خاصة للتدقيق، ويلتزم البرنامج بتنفيذ الخطة المحددة بعناية والأخذ بتقارير المدققين وتقييم نتائجها، للوقوف على نقاط القوة وبيان نقاط الضعف، والعمل على تحسينها من أجل تحقيق الخطة الإسترايجية للبرنامج. وفيما يتعلق بالتدقيق الخارجي، يحرص برنامج بكالوريوس الاقتصاد والمصارف الإسلاميةعلى الإهتمام به للتأكد من مطابقة البرنامج لمتطلبات الإعتماد والجودة، وتعزيز سمعة البرنامج على المستوى المجلي والدولي، ومدى ملائمته الخطط والمناهج الدراسية لحاجات سوق العمل. [</span>6<span dir="rtl">-</span>3<span dir="rtl">-</span>1<span dir="rtl">]</span></p>
<p><span dir="rtl">كما يتوفر في برنامج بكالوريوس الاقتصاد والمصارف الإسلاميةخطط محددة من أجل التدقيق الداخلي لتقييم الأداء التعليمي والإداري وفق معايير الجودة المعتمدة في الجامعة، ومراجعة تحقيق مخرجات التعلم ومدى توافقها والأهداف الإستراتيجية. حيث تتوفر في برنامج بكالوريوس الاقتصاد والمصارف الإسلاميةلجنة خاصة للقيام بإجراءات التدقيق الداخلي من أجل متابعة الخطط التحسينية القابلة للقياس، ومراجعة الوثائق وتقارير الأداء وتقارير الإختبارات. وبناء على التقرير الدوري وتحليل نتائجه، يتم إجراء بعض التوصيات مثل توفير التدريب والتطوير لأعضاء هيئة التدريس، وتطوير المناهج الدراسية، وتوفير الموارد اللازمة، وتعزيز التواصل مع الطلبة وجمع ملاحظاتهم. [</span>6<span dir="rtl">-</span>3<span dir="rtl">-</span>2<span dir="rtl">]</span></p></td>
</tr>
</tbody>
</table>
`,
  },
  'crit6-sub4': {
    content: `
<table>
<colgroup>
<col style="width: 100%">
</colgroup>
<tbody>
<tr class="odd">
<td><p><span dir="rtl">يتوفر لدى برنامج بكالوريوس الاقتصاد والمصارف الإسلاميةإجراءات ملائمة للتقيم الذاتي للبرنامج والذي يتم بشكل دوري، حيث تتمثل هذه الإجراءات بمراجعة دورية لضمان استمرارية الحاجة للمؤهل، ومراجعة دورية للخطة الدراسية والعمل على تعديلها وتحديثها باستمرار، بالإضافة إلى تطوير استراتيجيات التدريس المستخدمة لمواكبة المستجدات العالمية والأدوات التقنية وذلك من أجل تحقيق الأهداف التعليمية والإدارية في البرنامج. يستخدم برنامج بكالوريوس الاقتصاد والمصارف الإسلاميةالعديد من الأدوات للتحقق من فاعلية البرنامج ولضمان تحقيق الأهداف، كالإستبانات الخاصة بالطلبة وأعضاء هيئة التدريس وأرباب العمل والخبراء، لتقديم التغذية الراجعة اللازمة لتحسين الأداء وتعزيز الكفاءة. [</span>6<span dir="rtl">-</span>4<span dir="rtl">-</span>1<span dir="rtl">]</span></p>
<p><span dir="rtl">كما يتوفر لدى برنامج بكالوريوس الاقتصاد والمصارف الإسلاميةالأليات اللازمة لمتابعة التوصيات والنتائج التي تجرى بشكل دوري كإعداد التقارير، حيث يتم توثيق نتائج المراجعة في تقارير شاملة ويتم عرضها على لجنة ضمان الجوددة في البرنامج والكلية، لضمان متابعة تنفيذ التوصيات التي تحددها المراجعات الدورية لضمان تحسين الأداء وتطوير البرامج. ومن الأمثلة على تنفيذ توصيات المراجعة الدورية، عمل مراجعة دورية لأداء أعضاء هيئة التدريس من خلال تقديم التقرير السنوي للأداء، ويقوم البرنامج بتصنيف المخرجات المتوقعة وفقًا لمستويات تحقق الواصفات المحددة في الإطار الوطني؛ من خلال استخدام إنموذج تصنيف محدد لتحديد مدى تحقق كل مُخرج. كما يتم قياس مدى تحقق واصفات الإطار؛ من خلال استخدام أدوات التقييم المتنوعة، مثل: الاختبارات، والمشاريع، والتقارير، ويتم تنفيذ التقييم بناءً على أسس القياس المحددة؛ وتحديد مدى تحقق واصفات الإطار الوطني مع تحليل البيانات وتقييم النتائج. [</span>6<span dir="rtl">-</span>4<span dir="rtl">-</span>2<span dir="rtl">]</span></p></td>
</tr>
</tbody>
</table>
`,
  },
  'crit6-sub5': {
    content: `
<table>
<colgroup>
<col style="width: 100%">
</colgroup>
<tbody>
<tr class="odd">
<td><p><span dir="rtl">يتوفر في برنامج بكالوريوس الاقتصاد والمصارف الإسلاميةمعايير قياسية لإجراءات المقارنات المرجعية للبرنامج نفسه في الكلية وفي الكليات المناظرة في الجامعات الأخرى؛ وعمد البرنامج إلى تحديد المعايير والمؤشرات التي تستخدم في المقارنة المرجعية لأقسام الاقتصاد والمصارف الإسلاميةفي كليات الشريعة والاتصال بالجامعات المحلية والإقليمية والعالمية، وتتمثل المقارنات المرجعية من خلال العديد من الإجراءات كمتابعة نتائج اختبارات الكفاءة المعرفية لطلبة الجامعة، وإختيار المؤسسات المرجعية المحلية والدولية من خلال تحديد برنامج بكالوريوس الاقتصاد والمصارف الإسلاميةفي الجامعات الأخرى وإجراء المقارنات اللازمة على أساسها، كما يلتزم برنامج بكالوريوس الاقتصاد والمصارف الإسلاميةبإستخدام أدوات مختلفة لإجراء المقارنات المرجعية اللازمة كمراجعة المناهج التدريسية واستراتيجات التدريس المستخدمة واستخدام أدوات تحليل مناسبة لتقييم الفجوات وتحديد مجالات التحسين. [</span>6<span dir="rtl">-</span>5<span dir="rtl">-</span>1<span dir="rtl">]</span></p>
<p><span dir="rtl">يقوم البرنامج بتوضيح الإجراءات المتبعة لجمع البيانات وتحليلها وتقييم المؤهل بناءً على المقارنة المرجعية، ولجأ إلى تحليل نتائج المقارنة المرجعية لتحديد نقاط القوة والضعف في المؤهل من خلال التحليل الرباعي (</span>SWOT<span dir="rtl">)؛ ويقدم البرنامج تقريراً لمناقشة النتائج وظهر مدى توافق المؤهل مع مؤهلات إقليمية أو دولية من خلال المقارنات المرجعية، وتم تحليل البيانات المجمعة ومناقشتها وتوثيقها بمحاضر اجتماعات مجالس الحاكمية؛ لفهم النتائج واستخلاص الاستنتاجات، وكذلك استنتاج توصيات مستندة إلى نتائج وتحليلات المقارنة المرجعية، وتطبيق هذه التوصيات في السياسات والإجراءات والممارسات المستقبلية لتحسين الأداء والجودة، منها تعديل خطة البرنامج، وتعديل الخطة الدراسية للبرنامج بشكل دوري ومستمر. [</span>6<span dir="rtl">-</span>5<span dir="rtl">-</span>2<span dir="rtl">]</span></p>
</td>
</tr>
</tbody>
</table>
`,
  },
  'crit6-summary': {
    title: 'ملخص المعيار السادس: التقييم الذاتي والتطوير المستمر',
    content: `
<p><span dir="rtl">سعى برنامج بكالوريوس الاقتصاد والمصارف الإسلاميةإلى تحقيق أهدافه من خلال مجموعة من المهام التي نُفذت بشكل منهجي خلال الأعوام الدراسية الخمسة الماضية (</span>2021<span dir="rtl">-</span>2026<span dir="rtl">). وقد ارتكزت هذه الجهود على الأنشطة والإجراءات التي تعكس التزام البرنامج بمعايير الجودة وضمان تنفيذ السياسات التعليمية والأنشطة المنهجية واللامنهجية بما ينسجم مع متطلبات هيئة الاعتماد وضمان الجودة.</span></p>
<p><span dir="rtl">وقد تضمنت المهام الأساسية لبرنامج بكالوريوس الاقتصاد والمصارف الإسلاميةعدة محاور رئيسة، من أبرزها: قياس وتقويم عناصر الفاعلية التعليمية مثل الخطط الدراسية، الامتحانات، البحث العلمي، الأنشطة العلمية، وخدمة المجتمع. كما عمل البرنامج على تطوير معايير التقييم الخاصة بأعضاء هيئة التدريس، ومتابعة نسب الإنجاز بشكل دوري من خلال إعداد تقارير دقيقة تسهم في رفع كفاءة مخرجات البرنامج من حيث المعرفة والمهارات، وبما يتماشى مع التطورات المستمرة في مجالات التكنولوجيا والتعليم وسوق العمل. وإلى جانب ذلك، أولى البرنامج اهتمامًا خاصًا بـ قياس مستوى رضا الطلبة عن جودة الفصل الدراسي والبيئة الجامعية، وضمان استيفاء متطلبات الاعتماد العام في الوقت المناسب، فضلاً عن توفير الموارد اللازمة لديمومة أنشطة البرنامج، ومتابعة عمليات استحداث تخصصات وبرامج أكاديمية جديدة.</span></p>
<p><span dir="rtl">وفيما يتعلق بالإجراءات، فقد اعتمد البرنامج نهجًا يقوم على عقد اجتماعات دورية لمناقشة عمليات المتابعة والتطوير، وهو ما تم الالتزام به على مدار جميع الأعوام الدراسية المشمولة بالتقرير. وقد أسفرت هذه الاجتماعات عن اتخاذ مجموعة من القرارات والإجراءات التي انعكست بصورة إيجابية على جودة التعليم في البرنامج.</span></p>
<p><span dir="rtl">وشمل التقييم مراجعة واعتماد عدد من الخطط الدراسية؛ حيث تم اعتماد الخطة الدراسية (</span>12<span dir="rtl">) للمقررات المعتمدة من قبل هيئة الاعتماد الأكاديمي في العام</span> 2024<span dir="rtl">-</span>2025<span dir="rtl">.</span></p>
<p><span dir="rtl">ورغم هذه النجاحات، فقد واجه البرنامج بعض التحديات التي أثرت على سير العمل، أبرزها: ضعف الوعي بثقافة الجودة، والظروف الصحية والبيئية التي فرضتها جائحة كورونا، إضافة إلى الظروف اللوجستية المرتبطة بعملية التعليم والتعلم. ومع ذلك، تعامل البرنامج مع هذه التحديات من خلال مجموعة من الإجراءات التصحيحية، من أهمها: عقد دورات تدريبية متخصصة لأعضاء هيئة التدريس، تطبيق المعايير الصحية، تفعيل استخدام التكنولوجيا في التعليم، واستمرارية الاعتماد على منصات التعلم الإلكترونية، كما تم تعزيز متابعة نتائج التدقيق الداخلي والخارجي والعمل على تحسينها، إلى جانب متابعة متطلبات الحصول على الاعتمادات الأكاديمية، والتأكد من مواءمة البرنامج للتطورات المستمرة واحتياجات سوق العمل.</span></p>
<p><span dir="rtl">وفي إطار الخطة السنوية، عمل البرنامج على تطوير آليات المتابعة وتعزيز ثقافة الجودة بين جميع الأطراف ذات العلاقة (أعضاء هيئة التدريس، الطلبة، الخريجون، أرباب العمل، والمجتمع المحلي). وقد انعكس ذلك في تحقيق إنجازات ملموسة تؤكد التزام البرنامج بالجودة كخيار استراتيجي، ودعامة أساسية لاستمراريته وريادته.</span></p>
`,
  },
};

const homeButton = addTopButton('home', 'الرئيسية', showHome);
criteria.forEach((criterion, index) => {
  addTopButton(`crit${index + 1}`, `المعيار ${ordinals[index]}`, () => showCriterion(criterion, index));
});
setCurrent(homeButton, topNav);
showHome();
