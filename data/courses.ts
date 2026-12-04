export type CourseLevel = "مبتدئ" | "متوسط" | "متقدم" | "جميع المستويات";

export type CourseProduct = {
  /** معرف فريد للدورة */
  id: string;
  /** عنوان الدورة */
  title: string;
  /** وصف قصير يوضح ما سيحصل عليه المشترك */
  description: string;
  /** السعر الحالي (يمكنك كتابته بأي عملة مثل 29$ أو 4500 دج) */
  price: string;
  /** السعر قبل الخصم (اختياري - يظهر مشطوبًا) */
  originalPrice?: string;
  /** مستوى الدورة */
  level: CourseLevel;
  /** مدة الدورة (مثال: 10 ساعات) */
  duration: string;
  /** عدد الدروس (مثال: 32 درسًا) */
  lessonsCount: string;
  /** نقاط مختصرة لما تتضمنه الدورة */
  highlights: string[];
  /** شارة اختيارية مثل: "الأكثر طلبًا" أو "عرض خاص" */
  badge?: string;
  /**
   * رابط الشراء أو الطلب المباشر (مثل Gumroad أو Payhip أو Stripe أو رابط واتساب).
   * إذا تركته فارغًا "" سيفتح زر الشراء نافذة تفاصيل وطلب سريعة.
   */
  buyUrl: string;
  /** تمييز البطاقة بصريًا */
  featured?: boolean;
  /** اجعله false إذا كانت الدورة غير متاحة للشراء حاليًا (ستظهر بحالة قريبًا) */
  available?: boolean;
  /** فعّله لإخفاء الدورة مؤقتًا دون حذفها */
  hidden?: boolean;
};

export type CoursesStoreConfig = {
  /** عنوان صفحة الدورات */
  title: string;
  /** وصف مختصر يظهر أسفل العنوان */
  intro: string;
  /** نص زر الشراء */
  buyButtonLabel: string;
  /** رابط طلب بديل عام (مثل واتساب) يُستخدم عند عدم وجود buyUrl خاص بالدورة */
  fallbackOrderUrl: string;
  /** ملاحظة ثقة قصيرة أعلى القائمة */
  trustNote: string;
};

export const coursesStore: CoursesStoreConfig = {
  title: "دوراتي",
  intro: "دورات عملية مركّزة تساعدك على التعلم والتطبيق خطوة بخطوة.",
  buyButtonLabel: "شراء الدورة",
  fallbackOrderUrl: "",
  trustNote: "وصول مدى الحياة · تطبيق عملي · تحديثات مجانية",
};

/**
 * قائمة الدورات المعروضة للبيع في صفحة /courses.
 * يمكنك تعديل الأسعار والعناوين وإضافة روابط الشراء داخل buyUrl بسهولة.
 */
export const coursesForSale: CourseProduct[] = [
  {
    id: "web-fundamentals",
    title: "دورة أساسيات البرمجة وتطوير الويب",
    description: "مسار عملي مبسّط يأخذك من الصفر حتى بناء ونشر أول مواقعك الاحترافية.",
    price: "29$",
    originalPrice: "49$",
    level: "مبتدئ",
    duration: "10 ساعات",
    lessonsCount: "32 درسًا",
    badge: "الأكثر طلبًا",
    featured: true,
    available: true,
    buyUrl: "",
    highlights: [
      "فهم أساسيات HTML و CSS و JavaScript بأسلوب عملي",
      "بناء 3 مشاريع حقيقية جاهزة لمعرض أعمالك",
      "ملفات المشاريع مفتوحة المصدر مع تحديثات مستمرة",
    ],
  },
  {
    id: "modern-ui-dev",
    title: "دورة بناء واجهات حديثة للموبايل والويب",
    description: "تعلّم تصميم وتطوير واجهات سريعة ومتجاوبة تعمل بسلاسة على جميع الشاشات.",
    price: "39$",
    level: "متوسط",
    duration: "12 ساعة",
    lessonsCount: "38 درسًا",
    badge: "تطبيقي",
    available: true,
    buyUrl: "",
    highlights: [
      "بناء مكونات نظيفة ومتجاوبة باستخدام React و Next.js",
      "تحسين السرعة وتجربة المستخدم على الهواتف",
      "تطبيق كامل من التصميم وحتى النشر على الإنترنت",
    ],
  },
  {
    id: "digital-product-launch",
    title: "دورة إطلاق مشروعك الرقمي الأول",
    description: "خطوات واضحة لتحويل مهارتك أو فكرتك إلى منتج رقمي جاهز للبيع أونلاين.",
    price: "19$",
    originalPrice: "29$",
    level: "جميع المستويات",
    duration: "6 ساعات",
    lessonsCount: "18 درسًا",
    badge: "عرض خاص",
    available: true,
    buyUrl: "",
    highlights: [
      "بناء صفحة هبوط بسيطة ومقنعة لعرض منتجك أو دورتك",
      "تهيئة تجربة الطلب والدفع الإلكتروني بسلاسة",
      "قوالب جاهزة تختصر عليك وقت التنفيذ",
    ],
  },
];
