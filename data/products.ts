export type DigitalProduct = {
  /** معرف فريد للمنتج */
  id: string;
  /** اسم المنتج الرقمي */
  title: string;
  /** وصف مختصر من سطر واحد أو سطرين */
  description: string;
  /** السعر الحالي (مثل 12$ أو 2500 دج — اتركه فارغًا لإظهار حالة "متاح عبر الرابط") */
  price: string;
  /** السعر قبل الخصم (اختياري) */
  originalPrice?: string;
  /** نوع المنتج (مثل: قالب جاهز، حزمة أكواد، كتاب PDF) */
  category: string;
  /** الصيغة أو التقنية المستخدمة (مثل: Next.js + TypeScript) */
  format: string;
  /** مسار صورة المنتج داخل مجلد public (اختياري) */
  imageUrl?: string;
  /** شارة اختيارية (مثل: الأكثر مبيعًا) */
  badge?: string;
  /** تمييز بطاقة المنتج بصريًا */
  featured?: boolean;
  /**
   * رابط الشراء المباشر (Gumroad، Payhip، Lemon Squeezy، أو واتساب).
   * إذا تركته فارغًا "" سيفتح زر الشراء نافذة طلب سريعة.
   */
  buyUrl: string;
  /** اجعله false لإظهار المنتج بحالة قريبًا */
  available?: boolean;
  /** فعّله لإخفاء المنتج مؤقتًا */
  hidden?: boolean;
};

export type ProductsStoreConfig = {
  /** عنوان صفحة المنتجات الرقمية */
  title: string;
  /** وصف مختصر أسفل العنوان */
  intro: string;
  /** نص زر الشراء */
  buyButtonLabel: string;
  /** رابط طلب بديل عام يُستخدم عند عدم وجود buyUrl خاص بالمنتج */
  fallbackOrderUrl: string;
  /** ملاحظة مختصرة أسفل الوصف */
  trustNote: string;
};

export const productsStore: ProductsStoreConfig = {
  title: "المنتجات الرقمية",
  intro: "قوالب وأكواد وملفات برمجية جاهزة تختصر عليك وقت التنفيذ.",
  buyButtonLabel: "شراء",
  fallbackOrderUrl: "",
  trustNote: "تحميل فوري · كود نظيف · جاهز للتعديل",
};

/**
 * قائمة المنتجات الرقمية الخاصة بالبرمجة في صفحة /products.
 * عدّل الأسعار والمنتجات وأضف روابط الدفع داخل buyUrl في أي وقت.
 */
export const digitalProducts: DigitalProduct[] = [
  {
    id: "ai-web-building-guide-complete",
    title: "دليل البناء بالذكاء الاصطناعي لغير المبرمجين (الطبعة الكاملة الموسّعة)",
    description:
      "مرجعك العملي الكامل لفهم خريطة الويب، وهندسة فكرتك، وتوجيه أدوات الذكاء الاصطناعي بـ 16 قالبًا جاهزًا، مع مشروع تطبيقي كامل، وربط الدفع والنماذج دون كود، حتى إطلاق موقعك الحي على الإنترنت.",
    price: "",
    category: "كتاب رقمي",
    format: "PDF · 10 فصول تطبيقية + 16 قالبًا جاهزًا",
    imageUrl: "/products/ai-web-building-guide-complete.jpg",
    badge: "متاح الآن",
    featured: true,
    available: true,
    buyUrl: "https://payhip.com/b/jl50D",
  },
  {
    id: "nextjs-security-auth-starter-kit",
    title: "Next.js Security & Auth Starter Kit",
    description:
      "قالب حماية ومصادقة جاهز للإنتاج يتضمن Middleware، صلاحيات RBAC، التحقق بـ Zod، وتحديد الطلبات (Rate Limiting 429).",
    price: "",
    category: "Starter Kit",
    format: "App Router · TypeScript · Tailwind",
    imageUrl: "/products/nextjs-security-auth-starter-kit.jpg",
    badge: "متاح الآن",
    featured: true,
    available: true,
    buyUrl: "https://payhip.com/b/tEYQp",
  },
  {
    id: "coding-handbook-pdf",
    title: "دليل مشاريع البرمجة العملية",
    description:
      "17 مشروعًا تطبيقيًا متكاملًا مرتبة على 3 مستويات (مبتدئ، متوسط، متقدم) مع هيكل الملفات وخطوات التنفيذ وأمثلة برمجية عملية في 80 صفحة منظمة.",
    price: "",
    category: "كتاب رقمي",
    format: "PDF + أمثلة برمجية · 80 صفحة",
    imageUrl: "/products/coding-projects-guide.jpg",
    badge: "متاح الآن",
    featured: true,
    available: true,
    buyUrl: "https://payhip.com/b/y7HzX",
  },
  {
    id: "html-css-complete-guide",
    title: "الدليل الشامل لتعلم HTML و CSS من الصفر إلى الاحتراف",
    description:
      "رحلة عملية مبسطة باللغة العربية تأخذك خطوة بخطوة من كتابة أول سطر كود حتى بناء ونشر مواقع ويب عصرية ومتجاوبة عبر 10 وحدات تعليمية وورش عمل ومشاريع تطبيقية.",
    price: "",
    category: "كتاب رقمي",
    format: "10 وحدات + ورش عمل ومشاريع",
    imageUrl: "/products/html-css-complete-guide.jpg",
    badge: "متاح الآن",
    featured: true,
    available: true,
    buyUrl: "https://payhip.com/b/6wyMh",
  },
  {
    id: "dev-bio-template",
    title: "قالب صفحة روابط احترافية للمطورين",
    description: "قالب عربي سريع ومتجاوب جاهز للنشر خلال دقائق مع ملف إعدادات واحد.",
    price: "12$",
    originalPrice: "19$",
    category: "قالب جاهز",
    format: "Next.js + TypeScript",
    badge: "الأكثر مبيعًا",
    available: true,
    buyUrl: "",
  },
  {
    id: "arabic-ui-kit",
    title: "حزمة مكونات واجهات عربية (RTL)",
    description: "مجموعة أزرار وبطاقات ونماذج نظيفة جاهزة للنسخ والاستخدام في مشاريعك.",
    price: "15$",
    category: "مكونات UI",
    format: "React + CSS",
    available: true,
    buyUrl: "",
  },
  {
    id: "landing-store-starter",
    title: "قالب صفحة هبوط لبيع الدورات والمنتجات",
    description: "تصميم بسيط ومرتب لعرض خدماتك أو منتجاتك الرقمية وزيادة المبيعات.",
    price: "19$",
    category: "قالب متجر",
    format: "Next.js + RTL",
    badge: "جديد",
    available: true,
    buyUrl: "",
  },
];
