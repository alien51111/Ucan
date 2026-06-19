import React, { useState, useMemo } from 'react';
import { Clock, Calendar, Globe, MapPin, Tag, ChevronRight, X, User, TrendingUp, Filter, Link as LinkIcon, ExternalLink, BookOpen } from 'lucide-react';
import { BlogPost } from '../types';
import { useTranslationStore } from '../store/translationStore';

// --- DATA LOCALIZATION DICTIONARIES ---

const LOCAL_CAT_MAP: Record<string, { en: string; ar: string }> = {
  'All': { en: 'All', ar: 'كل الفئات' },
  'Local Business': { en: 'Local Business', ar: 'الأعمال المحلية' },
  'Finance': { en: 'Finance', ar: 'المالية والاستثمار' },
  'Technology': { en: 'Technology', ar: 'التكنولوجيا والاتصالات' },
  'Energy': { en: 'Energy', ar: 'الطاقة والنفط' },
  'Global News': { en: 'Global News', ar: 'الأخبار العالمية' }
};

const LOCAL_REG_MAP: Record<string, { en: string; ar: string }> = {
  'All': { en: 'All Regions', ar: 'جميع المناطق' },
  'Iraq': { en: 'Iraq', ar: 'العراق' },
  'MENA': { en: 'MENA', ar: 'الشرق الأوسط' },
  'Global': { en: 'Global', ar: 'العالم' }
};

const AUTHOR_MAP: Record<string, string> = {
  'Ahmed Al-Sadr': 'أحمد الصدر',
  'Layla Karim': 'ليلى كريم',
  'Hassan Al-Basri': 'حسن البصري',
  'Sarah Jenkins': 'سارة جينكينز',
  'Dina Yasin': 'دينا ياسين',
  'Dr. Sameer Fadhil': 'د. سمير فاضل',
  'Tech Desk': 'مكتب التقارير التقنية',
  'City Monitor': 'راصد بغداد والمحافظات',
  'Environmental Watch': 'المرصد البيئي العراقي',
  'Finance Weekly': 'التقرير المالي الأسبوعي',
  'Business Wire IQ': 'ريادة الأعمال العراقية',
  'Future Tech': 'بوابة تكنولوجيا الغد',
  'Market Watch': 'مؤشر مراقبة الأسواق'
};

const ARTICLE_TRANSLATIONS: Record<string, { title: string; excerpt: string; content: string }> = {
  'real-1': {
    title: 'طريق التنمية العراقي: المسار الإستراتيجي بقيمة 17 مليار دولار للربط بين آسيا وأوروبا',
    excerpt: 'مشروع "القناة الجافة" الذي يربط ميناء الفاو الكبير بتركيا يستعد لتحويل العراق إلى مركز لوجستي عالمي رئيسي وتوطين الصناعات.',
    content: `يمثل مشروع طريق التنمية، المعروف على نطاق واسع باسم "القناة الجافة"، تحولاً محورياً في الاستراتيجية الاقتصادية للعراق، حيث ينتقل بالبلاد من الاعتماد الكلي على إنتاج النفط إلى أن تصبح قوة لوجستية وصناعية عالمية واعدة. يمتد هذا المشروع المليء بالفرص بقيمة تقديرية تبلغ 17 مليار دولار على طول 1200 كيلومتر من ميناء الفاو الكبير الجنوبي في البصرة إلى نقطة فيشخابور الحدودية مع تركيا الشمالية الشقيقة.

تشتمل المكونات الأساسية للمشروع على سكك حديدية فائقة السرعة للشحن والركاب ستصل سرعاتها إلى 300 كم/ساعة، بالإضافة إلى منظومة طرق سريعة حديثة وموازية. بمجرد دخوله مرحلة التشغيل الكامل، سيوفر هذا الممر البري أقصر مسار نقل بين قارة آسيا وأوروبا، وهو ما يجعله منافساً حقيقياً للقنوات والمسارات البحرية التقليدية للبضائع ذات الحساسية العالية للوقت، حيث يسهم في تقليل مدة العبور بين شنغهاي وروتردام بمعدل 10 إلى 15 يوماً.

تهدف المرحلة الأولى لتحقيق قدرة مناولة أولية تصل إلى 3.5 مليون حاوية و22 مليون طن من الشحنات السائبة سنوياً بحلول عام 2028، ومن المتوقع رفع هذه القدرة إلى 7.5 مليون حاوية بحلول عام 2038. لا يقتصر هذا الطريق الاستثماري الكبير على تسهيل الترانزيت فحسب؛ بل يرسي رؤية طموحة لإنشاء مدن لوجستية وصناعية كبرى على طول امتداده، مما ينعش اقتصاد الناصرية، السماوة، الديوانية، والموصل عبر دمجهم بشكل حيوي ومباشر في سلاسل الإمداد الدولية والإقليمية.

تعتبر الشراكات والتعاضد الإقليمي حجر الزاوية لإنجاح المبادرة، حيث أبدت تركيا والعديد من دول مجلس التعاون الخليجي الالتزام والدعم الكامل. تم توقيع اتفاقية رباعية بارزة ومشهودة بين العراق وتركيا وقطر والإمارات العربية المتحدة لتمويل وتطوير البنية الأساسية اللازمة، مما يبرهن على تكامل إقيلمي عراقي رصين.`
  },
  'real-2': {
    title: 'البنك المركزي يفرض الدفع الإلكتروني: بغداد الرقمية بالكامل على الأبواب؟',
    excerpt: 'البنك المركزي العراقي يطبق لوائح إلزامية صارمة لنقاط البيع للأجهزة والخدمات ومحطات الوقود لاستقرار الدينار والنمو الإلكتروني.',
    content: `في خطوة حاسمة وتقدمية للحد من الاقتصاد غير الرسمي وقطع الطرق أمام التقلبات المضرة بسعر صرف الدينار العراقي مقابل العملات الأجنبية، فرض الأمانة العامة لمجلس الوزراء تطبيق أنظمة نقاط الدفع الإلكتروني (POS) في كافة القطاعات الحيوية بالعاصمة والمحافظات مأخوذاً بتنسيق كامل ومرئي لمجمل الحركة التجارية.

تهدف هذه اللوائح الوطنية الطموحة لتخفيض الاعتماد شبه الكلي على التبادلات النقدية الورقية السائلة، وزيادة الشفافية والامتثال داخل الأوعية الاستثمارية والشركات الرسمية. دخل البنك المركزي العراقي (CBI) في شراكات فاعلة وتوافقات دولية لتدعيم موثوقية البنية الأساسية، ورخص للعديد من شركات ومزودي خدمات الدفع الرائدة لتسهيل الاستيعاب التدريجي من طرف العائلات والتجار والزبائن.

أفرز هذا التوجه تأثيراً مباشراً وملحوظاً على أرض الواقع، حيث تضاعفت مستويات المعاملات والمدفوعات الإلكترونية عبر منصات مثل كي كارد (Qi Card) وزين كاش (ZainCash) في شهور قليلة. تحفّز المصارف زبائنها عبر تفعيل آليات مرنة وبرامج نقاط واستعادات كاش باك تشجيعية، مما يجعل الدفع الإلكتروني تجربة عصرية مفرحة وآمنة.`
  },
  'real-3': {
    title: 'صفقة توتال إنرجيز بقيمة 27 مليار دولار: بدء تجمّع الغاز والطاقة النظيفة بالبصرة',
    excerpt: 'الشركة الفرنسية العملاقة تباشر الفعاليات الميدانية لأضخم استثمار طاقة لإنهاء حرق الغاز وتشييد محطة طاقة متطورة.',
    content: `مشروع نمو الغاز المتكامل بدأ أولى الخطوات التطبيقية بعد جولات من التفاوض الاستباقي البناء، مسجلاً واحداً من أكبر الاستثمارات الأجنبية المباشرة في تاريخ قطاع الطاقة العراقي. تتعاون شركة توتال إنرجير الفرنسية بنسبة (45%) إلى جانب شركة نفط البصرة عريقة التأسيس بنسبة (30%) وشركة قطر للطاقة الرائدة بنسبة (25%) لقيادة مشروع GGIP الاستراتيجي لتغذية احتياجات الكهرباء بالكامل وإحداث نقلة صديقة للبيئة.

يتألف التحرك من أربعة منطلقات تشغيلية كبرى: أولها تحصيل الغاز المهدب من ثلاثة حقول أساسية وهي (غرب القرنة 2، مجنون، وأرطاوي) لتوفير الوقود لمحطات توليد الطاقة الوطنية وتغطية الاستهلاك المنزلي وتقليل الاستيراد المكلف. ثانيها، استكمال خطط استخراج حقل أرطاوي البترولي والنهوض بطاقته التصديرية. ثالثها، مد وبناء منشأة معالجة مياه البحر لتوفير كميات كبيرة للحقن المكمني والمحافظة على مياه دجلة والفرات العذبة للنشاط الزراعي والمجتمعي.

الجانب الرابع يكمن في إطلاق أكبر مشروع طاقة متجددة وشمسية متميزة بسعة 1 جيجا واط في منطقة أرطاوي لتموقع العراق بذكاء في مجالات الاستدامة ومكافحة التغيرات الطقسية.`
  },
  'real-4': {
    title: 'مكاسب وانعكاسات رؤية السعودية 2030 على الاقتصاد الإقليمي والعراق',
    excerpt: 'مع تنويع الاستثمار في المملكة، تجد الشركات والقطاعات العراقية مسارات تصدير ومقاولات واعدة في مجالات البناء والإمداد الزراعي.',
    content: `المشاريع العملاقة غير المسبوقة في المملكة العربية السعودية مثل نيوم (NEOM) والمشروع المائي واللوجستي للبحر الأحمر تتطلب حجماً من الموارد ومواد البناء واللوجستيات يتجاوز أحيانا طاقات الإنتاج المحلية وحدها، ما أدى لإيجاد طفرة مشتركة وانعكاس تصديري مميز على العراق الجار والشريك الاستراتيجي.

بدأت شركات تجهيز وتأمين مواد البناء، وبالتحديد مصانع الإسمنت والحديد والصلب العراقية تشهد نموا مطردا في الطلبات العابرة للمنافذ المشتركة. أسهم افتتاح معبر عرعر الحدودي بانتظام وبوتيرة متسارعة محركاً لوجستياً قوياً ضاعف كميات التبادل التجاري والسلعي بمعدلات تفوق 200%.

يسعى مجلس التنسيق المشترك بنشاط وحث دءوب لإنشاء صناديق مالية واستثمارية واستصلاح أراض في الأنبار وسائر المحافظات لتجهيز الخضار ومنتجات التمور المتميزة للطلب المتنامي في الأسواق المجاورة.`
  },
  'real-5': {
    title: 'تطور المنظومة التقنية في أربيل: هل تصبح وادي السيليكون للعراق الواعد؟',
    excerpt: 'حاضنات ومسرعات أعمال تدعم رواد الأعمال والمبتكرين في إطلاق أفكار تجارة إلكترونية مبتكرة ولوجستيات متسارعة.',
    content: `مع توفر بيئة تنظيمية مرنة، وجودة اتصالات سلكية ولاسلكية متطورة، واستقرار ملحوظ، تحولت أربيل سريعاً إلى بؤرة انطلاق للعديد من الشركات الناشئة والصاعدة في المشهد العراقي. تعمل مساحات العمل المشتركة ومسرعات الأعمال مثل حاضنة Five One Labs ومؤسسة المحطة (The Station) بتمويل ودعم مكثف للتدريب والنهوض بالأفكار الإبداعية.

تتوالى قصص النجاح في مجالات شتى للطلب والتوصيل مثل Lezzoo (أول تطبيق عراقي يتم احتضانه في برنامج Y-Combinator العالمي) وموقع مسواغ الشهير (Miswag) اللذان يبرهنان على قدرة الكفاءات العراقية على إقناع أهم المستثمرين العالميين. وتتوسع التطبيقات لتغلب على التحديات المحيطة وتطلق حلول الدفع المبتكرة تدريجياً لتعميم الأثر التنموي للعاصمة وبقية المحافظات كالبصرة الساحلية وبغداد الكبرى.`
  },
  'real-6': {
    title: 'انضمام العراق لمنظمة التجارة العالمية: المزايا والتحديات للصناعة الوطنية والمصانع المغلقة',
    excerpt: 'وزارة التجارة العراقية تسرع وتيرة المباحثات لتأهيل القطاع الاقتصادي والوصول لمنظومة التجارة الحرة المتوازنة.',
    content: `رفعت وزارة التجارة مذكرات متكاملة إلى فريق العمل المندوب في منظمة التجارة العالمية (WTO) لتحريك وتحفيز مسارات الانضمام الفعلي المجمد منذ قرابة العقدين. يسهم الدخول إلى هذه المنظومة في تسهيل المعايير الاستهلاكية ومواكبة القنوات الاقتصادية الحديثة وإعطاء المستثمر الأجنبي درجات أعلى من الأمان القانوني وحرية التعاقد الدولي القائم على حماية الاستثمار والملكية الفكرية.

بالنسبة للمواطنين، يترجم هذا النبأ بأسعار منخفضة ومناسبة لشتى المنتجات والموديلات الإلكترونية والسيارات، لكن في المقابل يحذر رؤساء الاتحادات الصناعية (لا سيما مصانع الإسمنت والحديد والأسمدة العضوية الوطنية) من مخاطر منافسة السلع الرخيصة المستوردة من دول ومرافق ذات سقف تمويل خارجي كالصين وتركيا إذا لم ترافق العملية إجراءات دعم ذكية للمنتج لضمان الاستقرار الكفيل بتحديث الهياكل التصنيعية.`
  },
  'real-7': {
    title: 'الذكاء الاصطناعي التوليدي: فرصة اقتصادية بقيمة 320 مليار دولار في الشرق الأوسط',
    excerpt: 'تقرير دولي يوضح كيف يمكن للذكاء الاصطناعي وتكنولوجيا النماذج اللغوية رفع الكفاءة وتحسين استرجاع الطاقة والتوليد الذكي.',
    content: `الذكاء الاصطناعي التوليدي لا يقتصر على كتابة الرموز المبرمجة وإنشاء التصاميم، بل يتعدى ذلك إلى حوكمة وإرساء صيانة للمصافي الكيميائية، تحسين توزيع صهاريج الإمداد، وضبط فترات توقف مكامن استخراج الهيدروكربونات بالتعاطي اللحظي مع التدفق الكهربائي والمائي المتاح.

يقدر تقرير متخصص العوائد الإجمالية لتطبيق تكنولوجيات الآلة التوليدية بنحو 320 مليار دولار بحلول عام 2030 في عموم منطقة الشرق الأوسط وتحديداً ضمن قطاعات استهلاك الوقود. وبذات الشغف، تحرص كليات تكنولوجيا المعلومات في الجامعات العراقية الرصينة بطلب الاستشارات لضخ كفاءات ومبرمجين متدربين وقادرين على صياغة التحديات بالحلول الابتكارية الذكية.`
  },
  'real-8': {
    title: 'مترو بغداد: إطلاق المناقصات الدولية لإنشاء وتشييد الشبكة بقيمة 2.5 مليار دولار',
    excerpt: 'الهيئة الوطنية للاستثمار تفتح الأبواب للكونسورتيومات العالمية لحل أزمة الاختناقات المرورية الأزلية في العاصمة العراقية بغداد.',
    content: `أعلنت الهيئة الوطنية للاستثمار (NIC) فتح باب تقديم العطاءات الفنية والمقاصات المالية بأسلوب البناء والتشغيل والتحويل (DBOT) لإنشاء مترو بغداد الواعد بشبكة تغطي 64 كيلومتراً وتضم ما يزيد عن 64 محطة ممتدة في البقاع ذات الكثافة السكانية في بغداد.

يهدف المشروع الطموح لتشييد وسيلة انتقال جماعية نظيفة وسريعة تلغي الاختناقات المرورية في تقاطعات العاصمة وتدعم سياحة الأعمال والتواصل المباشر. عبّرت تكتلات استشارية ودولية من فرنسا (Alstom) وشرق آسيا عن الرغبة العارمة للدخول الشامل في المناقصات للتكامل والمباشرة السريعة في البناء والتشغيل.`
  },
  'real-9': {
    title: 'أزمة المناخ وجفاف الأهوار التاريخية بجنوب العراق وسبل المعالجة المستدامة',
    excerpt: 'انخفاض قياسي لمستويات المياه يهدد التراث العالمي للأهوار في الجبايش، ومطالبات بتبني حلول الري الذكي.',
    content: `أحدث التغير الطقسي وانخفاض هطول الأمطار تراجعاً حاداً ومقلقاً في مستويات المياه على المسطحات المائية المسجلة ضمن قائمة التراث العالمي لليونيسكو (UNESCO) في أهوار الجبايش التاريخية، مما سبب اضطراباً في معيشة مربي الجاموس وتجهيز الثروة السمكية والزراعية محلياً.

تطالب جمعيات البيئة والشركات الناشئة في مجالات التكنولوجيا الخضراء بتوطين وإرساء ممارسات الري الحديث بالتنقيط بدلاً من الطرق التقليدية التي تهدر الموارد وتسرع وتيرة التملح، لضمان استدامة مجاري دجلة والفرات للأجيال الحاضرة والمستقبلية كمرساة ثقافية للعراق العظيم.`
  },
  'real-10': {
    title: 'تنظيم العملات المشفرة: الموقف العراقي الحازم مقابل التقدم الإماراتي المالي',
    excerpt: 'وسط انفتاح دبي الرقمي وتأسيس VARA، يواصل البنك المركزي العراقي فرض قيود صارمة على تداول الأصول الرقمية.',
    content: `تتبلور مواقف متفاوتة لتنظيم الأصول الرقمية في المنطقة الإقليمية، حيث أرست دبي بنية وهيئة متخصصة لجذب الاستثمارات، في حين يشدد المركزي العراقي على الالتزام بالقواعد للحد من تقلبات صرف العملة ومجابهة عمليات المضاربة غير المنضبطة.

ومع ذلك، ومع تنامي الوعي المالي لجيل الشباب المهني، تتطلع دراسات تخصصية من داخل اللجان النيابية في البرلمان العراقي لاستكشاف جدوى تصميم "الدينار الرقمي" (CBDC) الخاضع لرقابة الدولة والمدعوم بالأصول، كحل استراتيجي بديل ونظيف يجمع مزايا البلوك تشين مع الأمان والسيادة النقدية للبلد.`
  }
};

const translateGeneratedTitle = (title: string, lang: string) => {
  if (lang !== 'ar') return title;
  return title
    .replace('launches new initiative', 'تطلق مبادرة تنموية ريادية جديدة')
    .replace('reports Q3 growth', 'تعلن نمواً مالياً قياسياً للربع الثالث')
    .replace('signs MOU', 'توقع مذكرة تفاهم استراتيجية كبرى')
    .replace('opens new headquarters', 'تفتتح مقرها الإقليمي الجديد المتطور')
    .replace('invests in AI', 'تستثمر في تقنيات الذكاء الاصطناعي الحديثة')
    .replace('partners with government', 'تعلن شراكة وطنية وثيقة مع الحكومة')
    .replace('in Baghdad', 'في بغداد العاصمة')
    .replace('in Basra', 'في البصرة الفيحاء')
    .replace('in Mosul', 'في الموصل الحدباء')
    .replace('in Erbil', 'في أربيل عاصمة الإقليم')
    .replace('in Najaf', 'في النجف الأشرف')
    .replace('in Kirkuk', 'في كركوك التاريخية')
    .replace('in Karbala', 'في كربلاء المقدسة')
    .replace('in Ramadi', 'في الرمادي')
    .replace('Zain Iraq', 'زين العراق للاتصالات')
    .replace('Asiacell', 'آسيا سيل للاتصالات')
    .replace('Korek', 'كورك تليكوم')
    .replace('Qi Card', 'البطاقة الذكية كي كارد')
    .replace('National Bank of Iraq', 'المصرف الأهلي العراقي')
    .replace('Sumer Commercial', 'مصرف سومر التجاري')
    .replace('General Electric', 'جنرال إلكتريك ميكانيكس')
    .replace('Siemens', 'سيمنز للحلول الصناعية')
    .replace('Daewoo', 'شركة دايو الكورية للإعمار');
};

const translateGeneratedExcerpt = (excerpt: string, lang: string) => {
  if (lang !== 'ar') return excerpt;
  return excerpt
    .replace('Major developments in the', 'تطورات محورية كبرى في قطاع')
    .replace('sector as', 'بينما تقوم شركة')
    .replace('expands its operations in', 'بتوسيع حضورها الاستثماري وبنيتها الخدمية في')
    .replace('to serve more customers.', 'لإنعاش النشاط وتأمين أفضل رعاية للزبائن محلياً.')
    .replace('Telecommunications', 'الاتصالات والشبكات')
    .replace('Banking', 'الخدمات المصرفية ومكننة المصارف')
    .replace('Construction', 'الإعمار والمقاولات والجيل الجديد')
    .replace('Healthcare', 'الخدمات الطبية والرعاية')
    .replace('Agriculture', 'الزراعة المستدامة والري')
    .replace('Education', 'التعليم والتدريب الأكاديمي');
};

const translateGeneratedContent = (content: string, lang: string) => {
  if (lang !== 'ar') return content;
  return 'أوضح المتحدث باسم الإدارة أن هذه الخطوة الإستراتيجية تأتي ضمن خطة التحول الاقتصادي الشامل التي تصبو لتنويع مصادر الدخل وزيادة فريات التشغيل، وتوليد مئات الفرص الوظيفية للكوادر المحلية المبدعة في مجالات الابتكار المهني والتكنولوجي.';
};

// --- REAL-WORLD ARTICLES INJECTION ---

const REAL_ARTICLES: BlogPost[] = [
  {
    id: 'real-1',
    title: { en: 'Iraq Development Road: The $17B Route Linking Asia to Europe', ar: ARTICLE_TRANSLATIONS['real-1'].title },
    excerpt: { en: 'The strategic "Dry Canal" project connecting Al-Faw Grand Port to Turkey is set to transform Iraq into a major global logistics hub.', ar: ARTICLE_TRANSLATIONS['real-1'].excerpt },
    content: { en: `The Development Road Project, widely known as the "Dry Canal," represents a pivotal shift in Iraq's economic strategy...`, ar: ARTICLE_TRANSLATIONS['real-1'].content },
    category: 'Local Business',
    region: 'Iraq',
    author: 'Ahmed Al-Sadr',
    date: 'Oct 24, 2023',
    readTime: '10 min read',
    image: 'https://images.unsplash.com/photo-1590247813693-5541d1c609fd?q=80&w=1200&auto=format&fit=crop',
    featured: true,
    resources: [
      { title: 'Ministry of Transport - Official Site', url: 'https://mot.gov.iq/' },
      { title: 'World Bank Iraq Overview', url: 'https://www.worldbank.org/en/country/iraq' },
      { title: 'Reuters: Iraq, Turkey, Qatar, UAE Deal', url: 'https://www.reuters.com/world/middle-east/iraq-turkey-qatar-uae-sign-preliminary-deal-cooperate-development-road-project-2024-04-22/' }
    ]
  },
  {
    id: 'real-2',
    title: { en: 'CBI Mandates Digital Payments: A Cashless Baghdad?', ar: ARTICLE_TRANSLATIONS['real-2'].title },
    excerpt: { en: 'The Central Bank of Iraq (CBI) enforces new POS regulations for petrol stations and malls to stabilize the dinar and modernize the economy.', ar: ARTICLE_TRANSLATIONS['real-2'].excerpt },
    content: { en: `In a decisive move to curb the shadow economy and stabilize the Iraqi Dinar...`, ar: ARTICLE_TRANSLATIONS['real-2'].content },
    category: 'Finance',
    region: 'Iraq',
    author: 'Layla Karim',
    date: 'Oct 22, 2023',
    readTime: '8 min read',
    image: 'https://images.unsplash.com/photo-1556742049-0cfed4f7a07d?q=80&w=800&auto=format&fit=crop',
    featured: false,
    resources: [
      { title: 'Central Bank of Iraq (CBI)', url: 'https://cbi.iq/' },
      { title: 'Qi Card Official Website', url: 'https://qi.iq/' }
    ]
  },
  {
    id: 'real-3',
    title: { en: 'TotalEnergies $27B Deal: Solar & Gas Capture Begins', ar: ARTICLE_TRANSLATIONS['real-3'].title },
    excerpt: { en: 'The French energy giant begins execution of the massive energy deal in Basra, focusing on ending gas flaring and building a 1GW solar plant.', ar: ARTICLE_TRANSLATIONS['real-3'].excerpt },
    content: { en: `The "Gas Growth Integrated Project" (GGIP) is finally underway after years of negotiation...`, ar: ARTICLE_TRANSLATIONS['real-3'].content },
    category: 'Energy',
    region: 'Iraq',
    author: 'Hassan Al-Basri',
    date: 'Oct 20, 2023',
    readTime: '7 min read',
    image: 'https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?q=80&w=800&auto=format&fit=crop',
    featured: false,
    resources: [
      { title: 'TotalEnergies Iraq Press Release', url: 'https://totalenergies.com/media/news/press-releases/iraq-totalenergies-signs-major-agreements-sustainable-development' },
      { title: 'Basra Oil Company', url: 'https://boc.oil.gov.iq/' }
    ]
  },
  {
    id: 'real-4',
    title: { en: "Saudi Arabia's Vision 2030 Spillover Effects", ar: ARTICLE_TRANSLATIONS['real-4'].title },
    excerpt: { en: 'As the Kingdom diversifies, Iraqi businesses are finding new export markets and partnership opportunities in construction and agriculture.', ar: ARTICLE_TRANSLATIONS['real-4'].excerpt },
    content: { en: `The massive giga-projects in Saudi Arabia, such as NEOM, The Line, and the Red Sea Project...`, ar: ARTICLE_TRANSLATIONS['real-4'].content },
    category: 'Global News',
    region: 'MENA',
    author: 'Sarah Jenkins',
    date: 'Oct 18, 2023',
    readTime: '6 min read',
    image: 'https://images.unsplash.com/photo-1548613053-220e8dd4934a?q=80&w=800&auto=format&fit=crop',
    featured: false,
    resources: [
      { title: 'Vision 2030 Official Site', url: 'https://www.vision2030.gov.sa/en/' },
      { title: 'Saudi Press Agency', url: 'https://www.spa.gov.sa/en' }
    ]
  },
  {
    id: 'real-5',
    title: { en: "Erbil's Tech Scene: The Silicon Valley of Iraq?", ar: ARTICLE_TRANSLATIONS['real-5'].title },
    excerpt: { en: 'Incubators like Five One Labs and the Station are fueling a wave of startups in Kurdistan, focusing on e-commerce and logistics.', ar: ARTICLE_TRANSLATIONS['real-5'].excerpt },
    content: { en: `With better internet infrastructure, a stable security situation...`, ar: ARTICLE_TRANSLATIONS['real-5'].content },
    category: 'Technology',
    region: 'Iraq',
    author: 'Dina Yasin',
    date: 'Oct 15, 2023',
    readTime: '6 min read',
    image: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?q=80&w=800&auto=format&fit=crop',
    featured: false,
    resources: [
      { title: 'Five One Labs', url: 'https://fiveonelabs.org/' },
      { title: 'Kapita - Iraq Tech Research', url: 'https://kapita.iq/' }
    ]
  },
  {
    id: 'real-6',
    title: { en: 'Iraq WTO Accession: Pros and Cons for Local Industry', ar: ARTICLE_TRANSLATIONS['real-6'].title },
    excerpt: { en: 'As Iraq accelerates its bid to join the World Trade Organization, local manufacturers fear cheaper imports while consumers cheer.', ar: ARTICLE_TRANSLATIONS['real-6'].excerpt },
    content: { en: `The Ministry of Trade has submitted new memorandums...`, ar: ARTICLE_TRANSLATIONS['real-6'].content },
    category: 'Local Business',
    region: 'Iraq',
    author: 'Dr. Sameer Fadhil',
    date: 'Oct 12, 2023',
    readTime: '8 min read',
    image: 'https://images.unsplash.com/photo-1579621970563-ebec7560ff3e?q=80&w=800&auto=format&fit=crop',
    featured: false,
    resources: [
      { title: 'WTO - Iraq Accession Status', url: 'https://www.wto.org/english/thewto_e/acc_e/a1_iraq_e.htm' },
      { title: 'Iraq Ministry of Trade', url: 'https://mot.gov.iq/' }
    ]
  },
  {
    id: 'real-7',
    title: { en: 'Generative AI: The $320 Billion Middle East Opportunity', ar: ARTICLE_TRANSLATIONS['real-7'].title },
    excerpt: { en: 'A McKinsey report highlights how AI could revolutionize the oil & gas and public sectors in the GCC and Iraq.', ar: ARTICLE_TRANSLATIONS['real-7'].excerpt },
    content: { en: `Generative AI is not just for chatbots and creative writing...`, ar: ARTICLE_TRANSLATIONS['real-7'].content },
    category: 'Technology',
    region: 'Global',
    author: 'Tech Desk',
    date: 'Oct 10, 2023',
    readTime: '5 min read',
    image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?q=80&w=800&auto=format&fit=crop',
    featured: false,
    resources: [
      { title: 'McKinsey & Company Insights', url: 'https://www.mckinsey.com/middle-east/our-insights' },
      { title: 'Ministry of Communications', url: 'https://moc.gov.iq/' }
    ]
  },
  {
    id: 'real-8',
    title: { en: 'Baghdad Metro: $2.5B Project Tenders Announced', ar: ARTICLE_TRANSLATIONS['real-8'].title },
    excerpt: { en: "The National Investment Commission opens bids for the long-awaited Baghdad Metro, aimed at solving the capital's chronic traffic.", ar: ARTICLE_TRANSLATIONS['real-8'].excerpt },
    content: { en: `The National Investment Commission (NIC) has officially opened international tenders...`, ar: ARTICLE_TRANSLATIONS['real-8'].content },
    category: 'Local Business',
    region: 'Iraq',
    author: 'City Monitor',
    date: 'Oct 08, 2023',
    readTime: '4 min read',
    image: 'https://images.unsplash.com/photo-1494515843206-f3117d3f51b7?q=80&w=800&auto=format&fit=crop',
    featured: false,
    resources: [
      { title: 'National Investment Commission (NIC)', url: 'https://investpromo.gov.iq/' },
      { title: 'Baghdad Municipality', url: 'https://amanatbaghdad.gov.iq/' }
    ]
  },
  {
    id: 'real-9',
    title: { en: 'Climate Change: The Marshlands Crisis', ar: ARTICLE_TRANSLATIONS['real-9'].title },
    excerpt: { en: 'Drought in Southern Iraq threatens UNESCO heritage sites and buffalo farming, prompting calls for modern water management.', ar: ARTICLE_TRANSLATIONS['real-9'].excerpt },
    content: { en: `Water levels in the Chibayish Marshes, a UNESCO World Heritage site...`, ar: ARTICLE_TRANSLATIONS['real-9'].content },
    category: 'Energy',
    region: 'Iraq',
    author: 'Environmental Watch',
    date: 'Oct 05, 2023',
    readTime: '6 min read',
    image: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?q=80&w=800&auto=format&fit=crop',
    featured: false,
    resources: [
      { title: 'UN Environment Programme (UNEP) Iraq', url: 'https://www.unep.org/regions/west-asia' },
      { title: 'Ministry of Water Resources', url: 'https://mowr.gov.iq/' }
    ]
  },
  {
    id: 'real-10',
    title: { en: "Crypto Regulation: Iraq's Hard Stance vs UAE's Embrace", ar: ARTICLE_TRANSLATIONS['real-10'].title },
    excerpt: { en: 'While Dubai positions itself as a crypto hub, the Central Bank of Iraq maintains a ban on cryptocurrency trading. Will this change?', ar: ARTICLE_TRANSLATIONS['real-10'].excerpt },
    content: { en: `The divergence in cryptocurrency policy in the Middle East is stark...`, ar: ARTICLE_TRANSLATIONS['real-10'].content },
    category: 'Finance',
    region: 'MENA',
    author: 'Finance Weekly',
    date: 'Oct 03, 2023',
    readTime: '5 min read',
    image: 'https://images.unsplash.com/photo-1518546305927-5a555bb7020d?q=80&w=800&auto=format&fit=crop',
    featured: false,
    resources: [
      { title: 'CBI Announcements', url: 'https://cbi.iq/news/view/1' },
      { title: 'VARA Dubai', url: 'https://www.vara.ae/' }
    ]
  }
];

// Combine generated list.

const generateSmartArticles = (lang: string): BlogPost[] => {
  const cities = ['Baghdad', 'Basra', 'Mosul', 'Erbil', 'Najaf', 'Kirkuk', 'Karbala', 'Ramadi'];
  const companies = ['Zain Iraq', 'Asiacell', 'Korek', 'Qi Card', 'National Bank of Iraq', 'Sumer Commercial', 'General Electric', 'Siemens', 'Daewoo'];
  const sectors = ['Telecommunications', 'Banking', 'Construction', 'Healthcare', 'Agriculture', 'Education'];
  const actions = ['launches new initiative', 'reports Q3 growth', 'signs MOU', 'opens new headquarters', 'invests in AI', 'partners with government'];
  
  const generated: BlogPost[] = [];
  
  for (let i = 0; i < 15; i++) {
    const company = companies[i % companies.length];
    const city = cities[i % cities.length];
    const action = actions[i % actions.length];
    const engTitle = `${company} ${action} in ${city}`;
    const engExcerpt = `Major developments in the ${sectors[i % sectors.length]} sector as ${company} expands its operations in ${city} to serve more customers.`;
    const engContent = `In a press release today, ${company} announced significant expansion plans aimed...`;

    generated.push({
      id: `gen-corp-${i}`,
      title: { en: engTitle, ar: translateGeneratedTitle(engTitle, 'ar') },
      excerpt: { en: engExcerpt, ar: translateGeneratedExcerpt(engExcerpt, 'ar') },
      content: { en: engContent, ar: translateGeneratedContent(engContent, 'ar') },
      category: 'Local Business',
      region: 'Iraq',
      author: 'Business Wire IQ',
      date: `Sep ${28 - i}, 2023`,
      readTime: '3 min read',
      image: '',
      featured: false,
      resources: [
        { title: `${company} Investor Relations`, url: 'https://google.com' },
        { title: `${city} Chamber of Commerce`, url: 'https://google.com' }
      ]
    });
  }

  const techTrends = ['Quantum Computing', '6G Networks', 'Cybersecurity Mesh', 'Green Hydrogen', 'Robotics', 'Cloud Sovereignty'];
  for (let i = 0; i < 10; i++) {
    const trend = techTrends[i % techTrends.length];
    const engTitle = `${trend}: The Next Frontier for MENA?`;
    const engExcerpt = `Global adoption of ${trend} is accelerating. How can Middle Eastern nations adapt to this paradigm shift?`;
    const engContent = `Experts suggest that ${trend} will define the next decade of digital transformation...`;

    generated.push({
      id: `gen-tech-${i}`,
      title: { en: engTitle, ar: lang === 'ar' ? `تقنية ${trend}: البوابة المستقبلية القادمة لمنطقة الشرق الأوسط؟` : engTitle },
      excerpt: { en: engExcerpt, ar: lang === 'ar' ? `يتسارع التبني العالمي لتقنيات ${trend}. كيف تواكب المجتمعات هذا التحول الجذري؟` : engExcerpt },
      content: { en: engContent, ar: translateGeneratedContent(engContent, 'ar') },
      category: 'Technology',
      region: 'Global',
      author: 'Future Tech',
      date: `Sep ${15 - i}, 2023`,
      readTime: '5 min read',
      image: '',
      featured: false,
      resources: [
        { title: `Global ${trend} Report 2023`, url: 'https://www.technologyreview.com/' },
        { title: 'MIT Technology Review', url: 'https://www.technologyreview.com/' }
      ]
    });
  }

  const marketTopics = ['Gold Reserves', 'Real Estate Prices', 'Inflation Rates', 'Oil Exports', 'Wheat Production'];
  for (let i = 0; i < 15; i++) {
     const topic = marketTopics[i % marketTopics.length];
     const engTitle = `${topic} Update: September Analysis`;
     const engExcerpt = `A detailed look at the fluctuations in ${topic} and what it means for the local investor.`;
     const engContent = `Market data shows a steady increase in ${topic} over the last quarter...`;

     generated.push({
      id: `gen-market-${i}`,
      title: { en: engTitle, ar: lang === 'ar' ? `تحديثات ${topic}: دراسة تحليلية لشهر أيلول` : engTitle },
      excerpt: { en: engExcerpt, ar: lang === 'ar' ? `نظرة تفصيلية فاحصة لتقلبات أسعار وحصص ${topic} وتأثيرها المباشر على المستثمرين.` : engExcerpt },
      content: { en: engContent, ar: translateGeneratedContent(engContent, 'ar') },
      category: 'Finance',
      region: i % 2 === 0 ? 'Iraq' : 'MENA',
      author: 'Market Watch',
      date: `Sep ${10 - (i%10)}, 2023`,
      readTime: '2 min read',
      image: '',
      featured: false,
      resources: [
        { title: 'Market Data Sheet', url: 'https://investing.com' },
        { title: 'Ministry of Planning Statistics', url: 'https://mop.gov.iq/' }
      ]
    });
  }

  return generated;
};

const SAFE_IMAGES = [
  'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=600&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1554774853-719586f8c277?q=80&w=600&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=600&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1579532537598-459ecdaf39cc?q=80&w=600&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1526304640152-d46196bfc4c7?q=80&w=600&auto=format&fit=crop'
];

const Blog: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedRegion, setSelectedRegion] = useState<string>('All');
  const [selectedArticle, setSelectedArticle] = useState<any | null>(null);
  const { lang } = useTranslationStore();

  const allPostsCombined = useMemo(() => {
    const rawGen = generateSmartArticles(lang);
    const finalGen = rawGen.map((post, idx) => ({
      ...post,
      image: SAFE_IMAGES[idx % SAFE_IMAGES.length]
    }));
    return [...REAL_ARTICLES, ...finalGen];
  }, [lang]);

  const filteredPosts = useMemo(() => {
    return allPostsCombined.filter(post => {
      const matchCat = selectedCategory === 'All' || post.category === selectedCategory;
      const matchReg = selectedRegion === 'All' || post.region === selectedRegion;
      return matchCat && matchReg;
    });
  }, [selectedCategory, selectedRegion, allPostsCombined]);

  const featuredPost = filteredPosts.find(p => p.featured) || filteredPosts[0];
  const gridPosts = filteredPosts.filter(p => p.id !== featuredPost?.id);

  const formatReadTime = (timeStr: string) => {
    if (lang !== 'ar') return timeStr;
    return timeStr.replace('min read', 'دقائق قراءة').replace('10', '١٠').replace('8', '٨').replace('7', '٧').replace('6', '٦').replace('5', '٥').replace('4', '٤').replace('3', '٣').replace('2', '٢');
  };

  const getLocalDateStr = (dateStr: string) => {
    if (lang !== 'ar') return dateStr;
    return dateStr
      .replace('Oct', 'تشرين الأول')
      .replace('Sep', 'أيلول')
      .replace('2023', '٢٠٢٣');
  };

  const currentTitle = (post: any) => {
    if (!post) return '';
    return typeof post.title === 'string' ? post.title : (post.title[lang] || post.title['en'] || '');
  };

  const currentExcerpt = (post: any) => {
    if (!post) return '';
    return typeof post.excerpt === 'string' ? post.excerpt : (post.excerpt[lang] || post.excerpt['en'] || '');
  };

  const currentContent = (post: any) => {
    if (!post) return '';
    return typeof post.content === 'string' ? post.content : (post.content[lang] || post.content['en'] || '');
  };

  const currentAuthor = (post: any) => {
    if (!post) return '';
    const name = post.author;
    return lang === 'ar' && AUTHOR_MAP[name] ? AUTHOR_MAP[name] : name;
  };

  const currentCategory = (cat: string) => {
    return lang === 'ar' && LOCAL_CAT_MAP[cat] ? LOCAL_CAT_MAP[cat].ar : cat;
  };

  const currentRegion = (reg: string) => {
    return lang === 'ar' && LOCAL_REG_MAP[reg] ? LOCAL_REG_MAP[reg].ar : reg;
  };

  // Article Modal View
  if (selectedArticle) {
    return (
      <div className="fixed inset-0 z-[60] bg-white dark:bg-slate-950 overflow-y-auto animate-fade-in text-start">
        <button 
          onClick={() => setSelectedArticle(null)}
          className="fixed top-6 right-6 rtl:right-auto rtl:left-6 z-50 p-2 bg-black/10 dark:bg-white/10 rounded-full hover:bg-red-500 hover:text-white transition-colors backdrop-blur-md"
        >
          <X size={24} />
        </button>

        <div className="relative w-full h-[50vh]">
          <img src={selectedArticle.image} alt={currentTitle(selectedArticle)} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/50 to-transparent"></div>
          <div className="absolute bottom-0 left-0 rtl:left-auto rtl:right-0 p-8 md:p-16 max-w-4xl">
            <div className="flex gap-2 mb-4">
              <span className="bg-cyan-500 text-white px-3 py-1 rounded text-xs font-bold uppercase tracking-wider shadow-lg">
                {currentCategory(selectedArticle.category)}
              </span>
              <span className="bg-slate-700 text-white px-3 py-1 rounded text-xs font-bold uppercase tracking-wider shadow-lg">
                {currentRegion(selectedArticle.region)}
              </span>
            </div>
            <h1 className="text-3xl md:text-5xl lg:text-6xl font-black text-white brand-font mb-4 leading-tight drop-shadow-2xl">{currentTitle(selectedArticle)}</h1>
            <div className="flex flex-wrap items-center gap-6 text-slate-300 text-sm font-medium">
              <span className="flex items-center gap-2"><User size={16} className="text-cyan-400" /> {currentAuthor(selectedArticle)}</span>
              <span className="flex items-center gap-2"><Calendar size={16} className="text-cyan-400" /> {getLocalDateStr(selectedArticle.date)}</span>
              <span className="flex items-center gap-2"><Clock size={16} className="text-cyan-400" /> {formatReadTime(selectedArticle.readTime)}</span>
            </div>
          </div>
        </div>

        <div className="max-w-3xl mx-auto py-12 px-6">
          <p className="text-xl md:text-2xl text-slate-900 dark:text-white font-medium leading-relaxed mb-10 border-l-4 rtl:border-l-0 rtl:border-r-4 border-cyan-500 pl-6 rtl:pl-0 rtl:pr-6 italic">
            {currentExcerpt(selectedArticle)}
          </p>
          <div className="prose prose-lg dark:prose-invert max-w-none text-slate-600 dark:text-slate-300">
            {currentContent(selectedArticle).split('\n\n').map((paragraph: string, idx: number) => (
              <p key={idx} className="mb-6 leading-loose">{paragraph}</p>
            ))}
          </div>

          {/* Sources Section */}
          {selectedArticle.resources && selectedArticle.resources.length > 0 && (
            <div className="mt-12 pt-8 border-t border-slate-200 dark:border-slate-800">
              <h3 className="text-lg font-bold mb-4 text-slate-900 dark:text-white flex items-center gap-2 brand-font">
                <BookOpen size={20} className="text-cyan-500"/> 
                {lang === 'ar' ? 'المصادر والروابط الرسمية' : 'Sources'}
              </h3>
              <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {selectedArticle.resources.map((res: any, i: number) => (
                  <li key={i}>
                    <a href={res.url} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 p-3 rounded-lg bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-cyan-500 hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors text-sm font-medium text-slate-700 dark:text-slate-300">
                      <LinkIcon size={14} className="flex-shrink-0" />
                      <span className="truncate">{res.title}</span>
                      <ExternalLink size={12} className="ml-auto rtl:ml-0 rtl:mr-auto opacity-50" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}
          
          <div className="mt-12 pt-8 border-t border-slate-200 dark:border-slate-800">
            <h3 className="text-2xl font-bold mb-6 text-slate-900 dark:text-white flex items-center gap-2 brand-font">
              <TrendingUp size={24} className="text-cyan-500"/> 
              {lang === 'ar' ? 'مواضيع ذات صلة بالحدث' : 'Related Topics'}
            </h3>
            <div className="flex gap-2 flex-wrap">
              {['Business', 'Innovation', 'Middle East', 'Growth', 'Future', 'Economy', 'Tech'].map(tag => (
                <span key={tag} className="px-4 py-2 bg-slate-100 dark:bg-slate-900 rounded-full text-sm text-slate-600 dark:text-slate-404 hover:bg-cyan-100 dark:hover:bg-cyan-900/30 transition-colors cursor-pointer border border-transparent hover:border-cyan-500/30 font-mono">
                  #{lang === 'ar' ? (tag === 'Business' ? 'ريادة_الأعمال' : tag === 'Innovation' ? 'الابتكار' : tag === 'Middle East' ? 'الشرق_الأوسط' : tag === 'Growth' ? 'التنمية_المستدامة' : tag === 'Future' ? 'بوابة_المستقبل' : tag === 'Economy' ? 'الاقتصاد_الوطني' : 'التكنولوجيا') : tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-24 pb-12 px-4 md:px-8 max-w-7xl mx-auto min-h-screen text-start">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6 opacity-0 animate-fade-in-slow">
        <div>
          <h2 className="text-5xl md:text-7xl font-black text-slate-900 dark:text-white brand-font mb-2">
            {lang === 'ar' ? (
              <>أخبار <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-500 to-blue-600">يوكان</span></>
            ) : (
              <>UCAN <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-500 to-blue-600">NEWS</span></>
            )}
          </h2>
          <p className="text-slate-500 dark:text-slate-400 text-lg max-w-xl font-medium">
            {lang === 'ar' 
              ? `رؤية متكاملة لنهضة الاقتصاد والاستثمار العراقي. نتابع بنشاط ونغطي ${allPostsCombined.length} تقرير ومقال من البصرة إلى أربيل.`
              : `Real-time insights into Iraq's economic transformation. Covering ${allPostsCombined.length} stories from Basra to Erbil.`}
          </p>
        </div>
        
        {/* Filters */}
        <div className="flex flex-col gap-4 items-end w-full md:w-auto">
           {/* Region Filter */}
           <div className="flex bg-slate-205 dark:bg-slate-900 rounded-lg p-1 border border-slate-300 dark:border-slate-800">
             {['All', 'Iraq', 'MENA', 'Global'].map(region => (
               <button
                 key={region}
                 onClick={() => setSelectedRegion(region)}
                 className={`px-4 py-1.5 rounded-md text-sm font-bold transition-all ${
                   selectedRegion === region 
                   ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-sm' 
                   : 'text-slate-505 hover:text-slate-800 dark:hover:text-white'
                 }`}
               >
                 {region === 'All' ? (lang === 'ar' ? 'الكل' : 'All') : region}
               </button>
             ))}
           </div>
           
           {/* Category Scroll */}
           <div className="flex gap-2 overflow-x-auto max-w-full pb-2 scrollbar-hide">
              {['All', 'Local Business', 'Finance', 'Technology', 'Energy', 'Global News'].map(cat => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-2 rounded-full border text-xs font-bold whitespace-nowrap transition-all ${
                    selectedCategory === cat
                    ? 'bg-cyan-600 text-white border-cyan-600 shadow-md transform scale-105'
                    : 'bg-white dark:bg-slate-955 border-slate-200 dark:border-slate-800 text-slate-500 hover:border-cyan-400 dark:hover:border-cyan-500'
                  }`}
                >
                  {currentCategory(cat)}
                </button>
              ))}
           </div>
        </div>
      </div>

      {/* Hero Article */}
      {featuredPost && (
        <div 
          onClick={() => setSelectedArticle(featuredPost)}
          className="relative w-full h-[400px] md:h-[550px] rounded-[2rem] overflow-hidden mb-16 group cursor-pointer shadow-2xl opacity-0 animate-hero-reveal border border-slate-200 dark:border-slate-800"
        >
          <img 
            src={featuredPost.image} 
            alt={currentTitle(featuredPost)} 
            className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent"></div>
          
          <div className="absolute bottom-0 left-0 rtl:left-auto rtl:right-0 p-8 md:p-12 w-full md:w-2/3 lg:w-1/2 text-start">
             <div className="flex gap-2 mb-4 animate-slide-left">
                <span className="bg-cyan-600 text-white px-3 py-1 rounded text-xs font-bold uppercase shadow-lg shadow-cyan-900/20 tracking-wider">
                  {currentRegion(featuredPost.region)}
                </span>
                <span className="bg-white/20 backdrop-blur-md text-white px-3 py-1 rounded text-xs font-bold uppercase border border-white/20 tracking-wider">
                  {currentCategory(featuredPost.category)}
                </span>
             </div>
             <h3 className="text-3xl md:text-5xl font-black text-white leading-tight mb-4 drop-shadow-xl group-hover:text-cyan-400 transition-colors brand-font">
               {currentTitle(featuredPost)}
             </h3>
             <p className="text-slate-200 text-lg mb-6 line-clamp-2 drop-shadow-md font-medium leading-relaxed">
               {currentExcerpt(featuredPost)}
             </p>
             <div className="flex items-center gap-2 text-white font-bold text-sm group-hover:underline decoration-cyan-500 underline-offset-4">
               <span>{lang === 'ar' ? 'عرض التغطية والتقرير الشامل' : 'READ FULL STORY'}</span>
               <ChevronRight size={16} className="rtl:rotate-180" />
             </div>
          </div>
        </div>
      )}

      {/* Article Grid */}
      {gridPosts.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
          {gridPosts.map((post, index) => (
            <div 
              key={post.id}
              onClick={() => setSelectedArticle(post)}
              className="group flex flex-col cursor-pointer stagger-entry opacity-0 text-start"
              style={{ animationDelay: `${index * 0.05}s` }}
            >
              <div className="relative h-56 rounded-2xl overflow-hidden mb-5 border border-slate-100 dark:border-slate-800 shadow-sm">
                 <img src={post.image} alt={currentTitle(post)} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                 <div className="absolute top-4 left-4 rtl:left-auto rtl:right-4">
                   <span className="bg-white/90 dark:bg-slate-900/90 backdrop-blur-md px-2 py-1 rounded text-[10px] font-bold uppercase tracking-wider text-slate-800 dark:text-white border border-slate-200 dark:border-slate-700 shadow-sm">
                     {currentCategory(post.category)}
                   </span>
                 </div>
                 <div className="absolute inset-0 bg-cyan-500/0 group-hover:bg-cyan-500/10 transition-colors duration-300"></div>
              </div>
              
              <div className="flex-1 flex flex-col">
                 <div className="flex justify-between items-center mb-3 text-xs text-slate-500 dark:text-slate-400 uppercase tracking-wide font-bold">
                    <div className="flex items-center gap-1 font-sans">
                      <Globe size={12} /> {currentRegion(post.region)}
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock size={12} /> {formatReadTime(post.readTime)}
                    </div>
                 </div>
                 
                 <h4 className="text-xl font-bold text-slate-900 dark:text-white mb-3 line-clamp-2 leading-tight group-hover:text-cyan-600 dark:group-hover:text-cyan-400 transition-colors brand-font">
                   {currentTitle(post)}
                 </h4>
                 
                 <p className="text-slate-606 dark:text-slate-400 text-sm mb-4 line-clamp-3 flex-1 leading-relaxed font-medium">
                   {currentExcerpt(post)}
                 </p>
                 
                 <div className="flex items-center gap-2 pt-4 border-t border-slate-100 dark:border-slate-800 mt-auto">
                    <div className="w-6 h-6 rounded-full bg-gradient-to-br from-cyan-400 to-blue-600 flex items-center justify-center text-white text-[10px] font-bold">
                      {currentAuthor(post).charAt(0)}
                    </div>
                    <span className="text-xs font-bold text-slate-700 dark:text-slate-300">{currentAuthor(post)}</span>
                    <span className="ml-auto rtl:ml-0 rtl:mr-auto text-xs text-slate-400">{getLocalDateStr(post.date)}</span>
                 </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-20 opacity-0 animate-fade-in">
           <p className="text-2xl font-bold text-slate-400">
             {lang === 'ar' ? 'لم يتم العثور على أي مقالات تطابق شروط التصفية.' : 'No articles found for this filter.'}
           </p>
           <button onClick={() => { setSelectedCategory('All'); setSelectedRegion('All'); }} className="mt-4 text-cyan-500 hover:underline font-bold">
             {lang === 'ar' ? "إعادة ضبط تصنيفات البحث" : "Clear Filters"}
           </button>
        </div>
      )}
      
      <div className="mt-16 text-center stagger-entry animate-fade-in" style={{ animationDelay: '0.6s' }}>
        <button className="px-8 py-3 rounded-full border border-slate-300 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors text-sm font-bold text-slate-600 dark:text-slate-300 uppercase tracking-widest hover:border-cyan-500 cursor-pointer">
          {lang === 'ar' ? 'تحميل المزيد من المقالات والتقارير' : 'Load More Articles'}
        </button>
      </div>

      <style>{`
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .stagger-entry {
          animation: fadeInUp 0.6s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }

        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        .animate-fade-in {
          animation: fadeIn 0.4s ease-out forwards;
        }
        .animate-fade-in-slow {
          animation: fadeIn 0.8s ease-out forwards;
        }

        @keyframes heroReveal {
          from { opacity: 0; transform: scale(0.98); }
          to { opacity: 1; transform: scale(1); }
        }
        .animate-hero-reveal {
          animation: heroReveal 1s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
      `}</style>

    </div>
  );
};

export default Blog;
