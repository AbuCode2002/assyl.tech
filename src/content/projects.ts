import type { Locale } from "@/i18n/routing";

type L = Record<Locale, string>;

export type Project = {
  id: string;
  /** big display title */
  title: L;
  client: L;
  category: L;
  year: string;
  platform: "mobile" | "web";
  /** poster + looping preview (public/media) */
  poster: string;
  video: string;
  /** extra stills for the case modal */
  stills?: string[];
  summary: L;
  /** what the product does - bullet list */
  features: Record<Locale, string[]>;
  stack: string[];
  accent: string;
};

/** Portfolio. Add new works here - order = order on the site. */
export const projects: Project[] = [
  {
    id: "student-social",
    title: { ru: "Студенческая соцсеть", kz: "Студенттік әлеуметтік желі", en: "Student Social Network", ar: "شبكة طلابية" },
    client: { ru: "Университет", kz: "Университет", en: "University", ar: "جامعة" },
    category: { ru: "Мобильное приложение · iOS и Android", kz: "Мобильді қосымша · iOS және Android", en: "Mobile app · iOS and Android", ar: "تطبيق جوال · iOS و Android" },
    year: "2026",
    platform: "mobile",
    poster: "/media/social.jpg",
    video: "/media/social.mp4",
    summary: {
      ru: "Соцсеть для студентов большого университета: лента по интересам, чаты и профили, а проблемы из постов уходят в службы вуза и возвращаются официальным ответом с ходом решения. Приложение вышло в App Store.",
      kz: "Үлкен университет студенттеріне арналған әлеуметтік желі: қызығушылық бойынша лента, чаттар мен профильдер, ал посттағы мәселелер жоғары оқу орнының қызметтеріне түсіп, шешім барысы көрсетілген ресми жауаппен қайтады. Қосымша App Store-да жарияланды.",
      en: "A social network for a large university: an interest-based feed, chats and profiles, while problems raised in posts reach the university's services and come back as an official answer with a visible resolution trail. Published on the App Store.",
      ar: "شبكة اجتماعية لطلاب جامعة كبيرة: خلاصة حسب الاهتمامات، محادثات وملفات شخصية، والمشكلات المنشورة تصل إلى خدمات الجامعة وتعود بردٍّ رسمي مع تتبّع لمسار الحل. التطبيق منشور على App Store.",
    },
    features: {
      ru: ["Лента по факультетам, общежитиям и событиям", "Пост-проблема → официальный ответ и ход решения", "Расписание и оценки из системы вуза", "Переписка со сквозным шифрованием"],
      kz: ["Факультеттер, жатақханалар мен іс-шаралар бойынша лента", "Мәселе туралы пост → ресми жауап және шешім барысы", "Жоғары оқу орны жүйесінен сабақ кестесі мен бағалар", "Ұштан-ұшқа шифрланған хат алмасу"],
      en: ["Feed by faculty, dormitory and events", "A problem post gets an official answer and a resolution trail", "Timetable and grades from the university system", "End-to-end encrypted messaging"],
      ar: ["خلاصة حسب الكليات والسكن والفعاليات", "منشور المشكلة يحصل على ردّ رسمي ومسار حلّ واضح", "الجدول الدراسي والدرجات من نظام الجامعة", "مراسلات مشفّرة طرفًا إلى طرف"],
    },
    stack: ["Flutter", "Serverpod", "PostgreSQL", "iOS · Android"],
    accent: "#56e1ff",
  },
  {
    id: "duo-translator",
    title: { ru: "Duo Translator", kz: "Duo Translator", en: "Duo Translator", ar: "Duo Translator" },
    client: { ru: "Собственный продукт", kz: "Жеке өнім", en: "Our own product", ar: "منتج خاص بنا" },
    category: { ru: "Мобильное приложение · AI", kz: "Мобильді қосымша · AI", en: "Mobile app · AI", ar: "تطبيق جوال · AI" },
    year: "2026",
    platform: "mobile",
    poster: "/media/duo.jpg",
    video: "/media/duo.mp4",
    summary: {
      ru: "Переводчик для живого разговора двух людей через одну пару наушников: экран делится пополам, каждый говорит на своём языке и слышит перевод в своём наушнике.",
      kz: "Екі адамның бір жұп құлаққаппен тірі сөйлесуіне арналған аудармашы: экран екіге бөлінеді, әркім өз тілінде сөйлеп, аударманы өз құлаққабынан естиді.",
      en: "A translator for a live conversation between two people sharing one pair of earbuds: the screen splits in half, each speaks their own language and hears the translation in their own earbud.",
      ar: "مترجم لمحادثة حية بين شخصين يتشاركان سمّاعة واحدة: تنقسم الشاشة نصفين، كلٌّ يتحدث بلغته ويسمع الترجمة في سمّاعته.",
    },
    features: {
      ru: ["Восемь языков, включая арабский в трёх диалектах", "Половина собеседника развёрнута к нему", "Режим «Авто»: слушает обоих без кнопки", "Синхронный перевод - звучит, пока вы ещё говорите"],
      kz: ["Сегіз тіл, оның ішінде араб тілінің үш диалектісі", "Әңгімелесушінің жартысы оған қарай бұрылған", "«Авто» режимі: түймесіз екеуін де тыңдайды", "Синхронды аударма - сіз сөйлеп тұрғанда естіледі"],
      en: ["Eight languages, Arabic in three dialects", "The partner's half is rotated towards them", "Auto mode: listens to both, no button", "Simultaneous mode speaks while you are still talking"],
      ar: ["ثماني لغات، والعربية بثلاث لهجات", "نصف الشاشة مقلوب باتجاه محدّثك", "وضع تلقائي: يسمع الطرفين بلا زر", "ترجمة فورية تُنطق وأنت ما زلت تتكلم"],
    },
    stack: ["Flutter", "Gemini", "Groq", "Android"],
    accent: "#9b6bff",
  },
  {
    id: "factory-orders",
    title: { ru: "Учёт производства", kz: "Өндіріс есебі", en: "Production Tracking", ar: "متابعة الإنتاج" },
    client: { ru: "Оптовое производство", kz: "Көтерме өндіріс", en: "Wholesale manufacturing", ar: "إنتاج بالجملة" },
    category: { ru: "Веб-платформа · Учёт", kz: "Веб-платформа · Есеп", en: "Web platform · Operations", ar: "منصة ويب · إدارة العمليات" },
    year: "2026",
    platform: "web",
    poster: "/media/matras.jpg",
    video: "/media/matras.mp4",
    summary: {
      ru: "Учёт заказов и производства для оптового цеха: приём заказа, резерв готового со склада, движение по этапам цеха, оплаты и выдача. Работает каждый день на реальном производстве.",
      kz: "Көтерме цехқа арналған тапсырыстар мен өндіріс есебі: тапсырысты қабылдау, қоймадағы дайын өнімді броньдау, цех кезеңдері бойынша қозғалыс, төлемдер және беру. Нақты өндірісте күн сайын жұмыс істейді.",
      en: "Order and production tracking for a wholesale workshop: take the order, reserve finished stock, move it through the shop floor stages, handle payments and hand-off. Running daily in real production.",
      ar: "متابعة الطلبات والإنتاج لورشة بالجملة: استلام الطلب، حجز الجاهز من المخزن، تتبّع المراحل داخل الورشة، المدفوعات والتسليم. يعمل يوميًا في إنتاج حقيقي.",
    },
    features: {
      ru: ["Заказ со склада или в производство - в два касания", "Доска цеха: каркас, сборка, швея, упаковка", "Контроль оплат, долгов и просроченных заказов", "Этикетки, накладные и выдача по QR"],
      kz: ["Қоймадан немесе өндіріске тапсырыс - екі түрту", "Цех тақтасы: қаңқа, құрастыру, тігінші, қаптама", "Төлемдер, қарыздар және мерзімі өткен тапсырыстарды бақылау", "Этикеткалар, жүкқұжаттар және QR арқылы беру"],
      en: ["Order from stock or into production in two taps", "Shop-floor board: frame, assembly, sewing, packing", "Payments, debts and overdue orders at a glance", "Labels, waybills and QR hand-off"],
      ar: ["طلب من المخزن أو إلى الإنتاج بنقرتين", "لوحة الورشة: الهيكل، التجميع، الخياطة، التغليف", "متابعة المدفوعات والمتأخرات والطلبات المتأخرة", "ملصقات وبوالص تسليم ومناولة عبر QR"],
    },
    stack: ["Flutter", "Serverpod", "PostgreSQL", "Docker"],
    accent: "#3dffa8",
  },
  {
    id: "storeplan",
    title: { ru: "Store Plan", kz: "Store Plan", en: "Store Plan", ar: "Store Plan" },
    client: { ru: "Ритейл", kz: "Ритейл", en: "Retail", ar: "تجارة التجزئة" },
    category: { ru: "Мобильное приложение · 3D", kz: "Мобильді қосымша · 3D", en: "Mobile app · 3D", ar: "تطبيق جوال · 3D" },
    year: "2026",
    platform: "mobile",
    poster: "/media/storeplan.jpg",
    video: "/media/storeplan.mp4",
    summary: {
      ru: "Планировщик торгового зала: обмер помещения по стенам, расстановка стеллажей и оборудования, мгновенная 3D-модель магазина и коммерческое предложение.",
      kz: "Сауда залын жоспарлау: бөлмені қабырғалар бойынша өлшеу, сөрелер мен жабдықты орналастыру, дүкеннің лезде 3D-моделі және коммерциялық ұсыныс.",
      en: "Store floor planner: measure the room wall by wall, lay out shelving and equipment, get an instant 3D model of the store and a commercial proposal.",
      ar: "مخطِّط صالة العرض: قياس المكان جدارًا بجدار، توزيع الرفوف والتجهيزات، نموذج 3D فوري للمتجر وعرض سعر جاهز.",
    },
    features: {
      ru: ["Обмерный ход с проверкой замыкания контура", "Двери, витрины, колонны и розетки на плане", "Автораскладка стеллажей по категориям товаров", "3D-сцена и экспорт в .glb"],
      kz: ["Контурдың тұйықталуын тексеретін өлшеу жүрісі", "Жоспардағы есіктер, витриналар, бағандар мен розеткалар", "Тауар санаттары бойынша сөрелерді автоматты орналастыру", "3D-сахна және .glb экспорты"],
      en: ["Wall-by-wall survey with loop-closure check", "Doors, windows, columns and sockets on the plan", "Auto-layout of shelving by product category", "3D scene and .glb export"],
      ar: ["مسار قياس مع التحقق من إغلاق المحيط", "الأبواب والواجهات والأعمدة والمقابس على المخطط", "توزيع آلي للرفوف حسب فئات المنتجات", "مشهد 3D وتصدير إلى .glb"],
    },
    stack: ["React Native", "Three.js", "TypeScript", "Node.js"],
    accent: "#3b7bff",
  },
  {
    id: "krovla",
    title: { ru: "Krovla", kz: "Krovla", en: "Krovla", ar: "Krovla" },
    client: { ru: "Кровельная компания", kz: "Шатыр компаниясы", en: "Roofing company", ar: "شركة تسقيف" },
    category: { ru: "Мобильное приложение · Расчёты", kz: "Мобильді қосымша · Есептеулер", en: "Mobile app · Estimating", ar: "تطبيق جوال · حسابات" },
    year: "2026",
    platform: "mobile",
    poster: "/media/krovla.jpg",
    video: "/media/krovla.mp4",
    summary: {
      ru: "Приложение для замерщика: план дома, форма и уклон кровли, подбор материала с 3D-визуализацией и готовое КП в PDF прямо на объекте.",
      kz: "Өлшеушіге арналған қосымша: үй жоспары, шатырдың пішіні мен еңісі, 3D-визуализациямен материал таңдау және нысанда дайын PDF ұсыныс.",
      en: "An estimator's app: house plan, roof shape and pitch, material selection with 3D visualisation and a ready PDF proposal right on site.",
      ar: "تطبيق لفنّي القياسات: مخطط المنزل، شكل السقف وميله، اختيار المواد مع تصوّر 3D وعرض سعر PDF جاهز في الموقع.",
    },
    features: {
      ru: ["План дома по периметру стен", "Автоматический расчёт площади, коньков и ендов", "Каталог материалов с ценами", "3D-модель крыши и КП в PDF"],
      kz: ["Қабырға периметрі бойынша үй жоспары", "Аудан, жота және ендовтарды автоматты есептеу", "Бағалары бар материалдар каталогы", "Шатырдың 3D-моделі және PDF ұсыныс"],
      en: ["House plan from wall perimeter", "Automatic area, ridge and valley calculation", "Materials catalogue with prices", "3D roof model and PDF proposal"],
      ar: ["مخطط المنزل من محيط الجدران", "حساب آلي للمساحة وأطوال القمم والمجاري", "كتالوج مواد مع الأسعار", "نموذج 3D للسقف وعرض سعر PDF"],
    },
    stack: ["React Native", "Three.js", "PDF engine", "PostgreSQL"],
    accent: "#ff7a3d",
  },
  {
    id: "ai-analytics",
    title: { ru: "AI-аналитика", kz: "AI-аналитика", en: "AI Analytics", ar: "تحليلات AI" },
    client: { ru: "Университет", kz: "Университет", en: "University", ar: "جامعة" },
    category: { ru: "Веб-платформа · Аналитика", kz: "Веб-платформа · Аналитика", en: "Web platform · Analytics", ar: "منصة ويب · تحليلات" },
    year: "2026",
    platform: "web",
    poster: "/media/svodka.jpg",
    video: "/media/svodka.mp4",
    stills: ["/media/svodka-bars.jpg", "/media/svodka-3d.jpg"],
    summary: {
      ru: "Аналитическая сводка крупного университета в реальном времени: десятки тысяч студентов, факультеты, наука, география и 3D-загруженность аудиторий.",
      kz: "Ірі университеттің нақты уақыттағы аналитикалық жиынтығы: он мыңдаған студент, факультеттер, ғылым, география және аудиториялардың 3D-жүктемесі.",
      en: "Real-time analytics hub for a major university: tens of thousands of students, faculties, research, geography and 3D classroom occupancy.",
      ar: "ملخّص تحليلي لجامعة كبيرة في الزمن الحقيقي: عشرات آلاف الطلاب، الكليات، البحث العلمي، الجغرافيا وإشغال القاعات بعرض 3D.",
    },
    features: {
      ru: ["Интерактивная «галактика» факультетов", "Карта Казахстана: откуда студенты", "Сеть научного сотрудничества", "3D-модели корпусов с загрузкой аудиторий"],
      kz: ["Факультеттердің интерактивті «галактикасы»", "Қазақстан картасы: студенттер қайдан", "Ғылыми ынтымақтастық желісі", "Аудитория жүктемесі бар ғимараттардың 3D-модельдері"],
      en: ["Interactive faculty “galaxy”", "Map of Kazakhstan: where students come from", "Research collaboration network", "3D campus models with room occupancy"],
      ar: ["«مجرّة» تفاعلية للكليات", "خريطة كازاخستان: من أين يأتي الطلاب", "شبكة التعاون العلمي", "نماذج 3D للمباني مع إشغال القاعات"],
    },
    stack: ["Next.js", "WebGL", "D3", "Python", "PostgreSQL"],
    accent: "#56e1ff",
  },
  {
    id: "ai-assistant",
    title: { ru: "AI-ассистент", kz: "AI-ассистент", en: "AI Assistant", ar: "مساعد AI" },
    client: { ru: "Университет", kz: "Университет", en: "University", ar: "جامعة" },
    category: { ru: "AI-ассистент · LLM", kz: "AI-ассистент · LLM", en: "AI assistant · LLM", ar: "مساعد AI · LLM" },
    year: "2026",
    platform: "web",
    poster: "/media/chatbot.jpg",
    video: "/media/chatbot.mp4",
    summary: {
      ru: "Чат-бот на базе LLM, который отвечает на вопросы руководства по живым данным университета - на естественном языке, за секунды.",
      kz: "Университеттің нақты деректері бойынша басшылық сұрақтарына табиғи тілде, бірнеше секундта жауап беретін LLM негізіндегі чат-бот.",
      en: "An LLM-powered assistant that answers management questions over live university data - in natural language, in seconds.",
      ar: "روبوت محادثة مبني على LLM يجيب أسئلة الإدارة من بيانات الجامعة الحيّة - بلغة طبيعية وفي ثوانٍ.",
    },
    features: {
      ru: ["Ответы по данным из внутренних систем", "Русский и казахский языки", "Подсказки частых запросов", "Разграничение доступа к данным"],
      kz: ["Ішкі жүйелер деректері бойынша жауаптар", "Орыс және қазақ тілдері", "Жиі сұраулар бойынша кеңестер", "Деректерге қолжетімділікті шектеу"],
      en: ["Answers grounded in internal systems", "Russian and Kazakh languages", "Suggested frequent questions", "Role-based data access"],
      ar: ["أجوبة مبنية على بيانات الأنظمة الداخلية", "اللغتان الروسية والكازاخية", "اقتراحات للأسئلة المتكررة", "تقييد الوصول إلى البيانات"],
    },
    stack: ["LLM", "RAG", "Python", "Next.js"],
    accent: "#9b6bff",
  },
];
