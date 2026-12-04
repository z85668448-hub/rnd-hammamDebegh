export type LinkIcon =
  | "course"
  | "offer"
  | "gift"
  | "chat"
  | "video"
  | "book"
  | "bag"
  | "link";

export type SocialPlatform =
  | "tiktok"
  | "instagram"
  | "youtube"
  | "x"
  | "whatsapp"
  | "telegram"
  | "email";

export type ProfileConfig = {
  /** الاسم الظاهر أعلى الصفحة */
  name: string;
  /** اسم المستخدم بدون @ (اختياري - اتركه فارغًا لإخفائه) */
  handle: string;
  /** نبذة قصيرة من سطر أو سطرين */
  bio: string;
  /** أحرف بديلة في حال عدم وجود صورة */
  initials: string;
  /** مسار الصورة داخل مجلد public */
  avatarUrl: string;
  /** نص خفيف أسفل الصفحة (اختياري) */
  footerNote: string;
  /** عنوان ووصف المعاينة عند مشاركة الرابط */
  siteTitle: string;
  siteDescription: string;
};

export type CategoryLinkItem = {
  /** معرف فريد للرابط داخل القسم */
  id: string;
  /** عنوان الرابط */
  title: string;
  /** وصف قصير يظهر أسفل العنوان */
  description: string;
  /** الرابط الفعلي — اتركه فارغًا "" ليظهر بحالة "قريبًا" */
  href: string;
  /** أيقونة اختيارية (تستخدم أيقونة القسم افتراضيًا) */
  icon?: LinkIcon;
  /** شارة اختيارية مثل: "مميز" أو "خصم" أو "مجاني" */
  badge?: string;
  /** فعّله إذا كان الرابط رابط أفلييت/تسويق بالعمولة */
  sponsored?: boolean;
  /** فعّله لإخفاء الرابط مؤقتًا دون حذفه */
  hidden?: boolean;
};

export type BioCategory = {
  /** المسار في الرابط مثل courses ليصبح /courses */
  slug: string;
  /** عنوان الخانة في الصفحة الرئيسية وصفحة القسم */
  title: string;
  /** وصف قصير يظهر في البطاقة الرئيسية */
  description: string;
  /** نص توضيحي يظهر أعلى صفحة القسم (اختياري) */
  pageIntro?: string;
  /** أيقونة القسم */
  icon: LinkIcon;
  /** شارة اختيارية مثل: "ابدأ هنا" أو "مجاني" */
  badge?: string;
  /** تمييز البطاقة بصريًا في الصفحة الرئيسية */
  featured?: boolean;
  /** فعّله لإخفاء القسم مؤقتًا */
  hidden?: boolean;
  /**
   * اختياري: إذا أردت أن تفتح الخانة رابطًا خارجيًا مباشرة بدل الدخول لصفحة فرعية،
   * ضع الرابط هنا واتركه فارغًا "" لفتح صفحة الروابط الداخلية.
   */
  directHref?: string;
  /** قائمة الروابط التي تظهر عند الضغط على الخانة */
  items: CategoryLinkItem[];
};

export type SocialLink = {
  platform: SocialPlatform;
  label: string;
  /** اتركه فارغًا "" لإخفاء الأيقونة حتى تضيف الرابط لاحقًا */
  href: string;
};

export const profile: ProfileConfig = {
  name: "aimen.dev",
  handle: "",
  bio: "دورات عملية في البرمجة والتطوير، مع أفضل الأدوات والموارد المختارة لمشروعك القادم.",
  initials: "AD",
  avatarUrl: "/avatar.png",
  footerNote: "بعض الروابط قد تكون روابط تابعة (أفلييت) دون أي تكلفة إضافية عليك.",
  siteTitle: "aimen.dev | الدورات والموارد والروابط",
  siteDescription: "كل دورات وموارد وروابط aimen.dev في مكان واحد.",
};

/**
 * الأقسام الرئيسية في الصفحة الأولى.
 * عند الضغط على أي خانة، ينتقل الزائر إلى صفحة فرعية (مثل /courses) تعرض الروابط داخل items.
 * أضف روابطك لاحقًا داخل حقل href لكل عنصر في items.
 */
export const categories: BioCategory[] = [
  {
    slug: "courses",
    title: "دوراتي",
    description: "استكشف الدورات المتاحة للبيع وابدأ التعلم",
    pageIntro: "اختر الدورة المناسبة لمستواك وابدأ التعلم خطوة بخطوة.",
    icon: "course",
    badge: "ابدأ هنا",
    featured: true,
    /**
     * ملاحظة: صفحة /courses تستخدم واجهة عرض وبيع الدورات المخصصة
     * وتقرأ بياناتها من ملف data/courses.ts
     */
    items: [],
  },
  {
    slug: "products",
    title: "المنتجات الرقمية",
    description: "قوالب وأكواد وأدوات برمجية جاهزة للبيع",
    pageIntro: "قوالب وأكواد وملفات برمجية جاهزة تختصر عليك وقت التنفيذ.",
    icon: "bag",
    badge: "جديد",
    /**
     * ملاحظة: صفحة /products تستخدم واجهة بيع المنتجات الرقمية المخصصة
     * وتقرأ بياناتها من ملف data/products.ts
     */
    items: [],
  },
  {
    slug: "offers",
    title: "أفضل عروض الأفلييت",
    description: "توصيات وأدوات مختارة بعناية",
    pageIntro: "أفضل الأدوات والخدمات التي أستخدمها وأنصح بها مع عروض حصرية.",
    icon: "offer",
    items: [
      {
        id: "offer-1",
        title: "استضافة ومواقع سريعة للمشاريع",
        description: "خيار موثوق لإطلاق موقعك أو متجرك بسهولة",
        href: "",
        icon: "offer",
        badge: "موصى به",
        sponsored: true,
      },
      {
        id: "offer-2",
        title: "أدوات التصميم والذكاء الاصطناعي",
        description: "باقة أدوات توفر الوقت وترفع جودة العمل",
        href: "",
        icon: "bag",
        sponsored: true,
      },
    ],
  },
  {
    slug: "resources",
    title: "أحدث الموارد المجانية",
    description: "ملفات وأدوات مفيدة من دون تكلفة",
    pageIntro: "ملفات وقوالب وروابط مجانية تساعدك على التعلم وتنفيذ مشاريعك بسرعة.",
    icon: "gift",
    badge: "مجاني",
    items: [
      {
        id: "resource-1",
        title: "خارطة طريق تعلم البرمجة",
        description: "دليل مختصر يرتب لك خطوات التعلم دون تشتت",
        href: "",
        icon: "book",
        badge: "مجاني",
      },
      {
        id: "resource-2",
        title: "قوالب وملفات جاهزة للتحميل",
        description: "أدوات وملفات عملية للاستخدام المباشر",
        href: "",
        icon: "gift",
        badge: "مجاني",
      },
    ],
  },
  {
    slug: "contact",
    title: "قنوات التواصل",
    description: "تابعني وتواصل معي مباشرة",
    pageIntro: "اختر المنصة المناسبة للتواصل أو متابعة المحتوى اليومي.",
    icon: "chat",
    items: [
      {
        id: "contact-tiktok",
        title: "حساب TikTok",
        description: "شروحات سريعة ومحتوى تقني يومي",
        href: "",
        icon: "video",
      },
      {
        id: "contact-instagram",
        title: "حساب Instagram",
        description: "تحديثات قصيرة وتواصل مباشر",
        href: "",
        icon: "chat",
      },
      {
        id: "contact-direct",
        title: "تواصل للأعمال والاستفسارات",
        description: "واتساب أو البريد الإلكتروني للتعاون والاستشارات",
        href: "",
        icon: "link",
      },
    ],
  },
];

export function getCategoryBySlug(slug: string): BioCategory | undefined {
  return categories.find((category) => !category.hidden && category.slug === slug);
}

/**
 * روابط أيقونات التواصل أسفل الاسم في الصفحة الرئيسية
 * (تظهر الأيقونة تلقائيًا بمجرد وضع الرابط في href).
 */
export const socials: SocialLink[] = [
  { platform: "tiktok", label: "تيك توك", href: "" },
  { platform: "instagram", label: "إنستغرام", href: "" },
  { platform: "youtube", label: "يوتيوب", href: "" },
  { platform: "x", label: "إكس", href: "" },
  { platform: "whatsapp", label: "واتساب", href: "" },
  { platform: "telegram", label: "تيليجرام", href: "" },
  { platform: "email", label: "البريد الإلكتروني", href: "" },
];
