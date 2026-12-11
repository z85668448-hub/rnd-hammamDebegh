export type LinkIcon =
  | "services"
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
  bio: "مطور ويب | خدمات تصميم المواقع والمتاجر، دورات عملية، وأدوات مختارة للمطورين.",
  initials: "AD",
  avatarUrl: "/avatar.png",
  footerNote: "بعض الروابط قد تكون روابط تابعة (أفلييت) دون أي تكلفة إضافية عليك.",
  siteTitle: "aimen.dev | تصميم مواقع، دورات وموارد للمطورين",
  siteDescription:
    "مطور ويب — خدمات تصميم المواقع والمتاجر الإلكترونية، دورات عملية، منتجات رقمية وأدوات مختارة للمطورين.",
};

/**
 * الأقسام الرئيسية في الصفحة الأولى.
 * عند الضغط على أي خانة، ينتقل الزائر إلى صفحة فرعية (مثل /services أو /courses) تعرض الروابط داخل items.
 * أضف روابطك لاحقًا داخل حقل href لكل عنصر في items.
 */
export const categories: BioCategory[] = [
  {
    slug: "services",
    title: "تصميم مواقع ومتاجر إلكترونية",
    description: "تصفح معرض أعمالي أو اطلب موقعك الخاص الآن.",
    pageIntro:
      "أصمم وأطوّر مواقع سريعة ومتاجر إلكترونية احترافية متجاوبة مع جميع الشاشات ومهيأة للنمو.",
    icon: "services",
    badge: "متاح للعمل",
    featured: true,
    items: [
      {
        id: "service-portfolio",
        title: "تصفح معرض أعمالي",
        description: "نماذج حقيقية لمواقع ومتاجر وصفحات هبوط تم تنفيذها",
        href: "",
        icon: "services",
        badge: "أعمالي",
      },
      {
        id: "service-order",
        title: "اطلب موقعك أو متجرك الخاص الآن",
        description:
          "تواصل معي مباشرة لمناقشة فكرة مشروعك ومعرفة التكلفة ومدة التنفيذ",
        /** يمكنك استبدال "/contact" لاحقًا برابط واتساب أو نموذج الطلب المباشر */
        href: "/contact",
        icon: "chat",
        badge: "للعملاء",
      },
    ],
  },
  {
    slug: "courses",
    title: "دوراتي",
    description: "استكشف الدورات المتاحة للبيع وابدأ التعلم",
    pageIntro: "اختر الدورة المناسبة لمستواك وابدأ التعلم خطوة بخطوة.",
    icon: "course",
    badge: "ابدأ هنا",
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
    title: "أدوات أنصح بها",
    description: "توصيات وأدوات مختارة بعناية لمشاريعك",
    pageIntro: "أفضل الأدوات والخدمات التي أستخدمها يوميًا وأنصح بها لمشاريعك.",
    icon: "offer",
    items: [
      {
        id: "offer-1",
        title: "استضافة Hostinger السريعة",
        description:
          "استضافة سحابية سريعة وموثوقة لإطلاق موقعك أو متجرك بسهولة — احصل على خصم إضافي 20% فوري عبر هذا الرابط.",
        href: "https://www.hostinger.com/cart?product=hosting%3Acloud_economy&period=12&referral_type=cart_link&REFERRALCODE=2SHAYMENKLWD&referral_id=01a26520-e18d-768f-b1d7-98c53036cb37",
        icon: "offer",
        badge: "خصم 20%",
        sponsored: true,
      },
      {
        id: "offer-2",
        title: "تطبيقات أتمتة الذكاء الاصطناعي (Hostinger)",
        description:
          "استضافة جاهزة لتشغيل أدوات وأتمتة الذكاء الاصطناعي بدون إعداد خادم، مع ربط مدمج لواتساب وتيليجرام وخصم إضافي 20%.",
        href: "https://www.hostinger.com/cart?product=dockerhosting%3Astarter&period=12&referral_type=cart_link&REFERRALCODE=2SHAYMENKLWD&referral_id=01a2652c-3092-7841-8f00-da5b45529082&vps_application_id=245",
        icon: "services",
        badge: "خصم 20%",
        sponsored: true,
      },
    ],
  },
  {
    slug: "resources",
    title: "أحدث الموارد المجانية",
    description: "كتب وملفات وأدوات مفيدة من دون تكلفة",
    pageIntro: "ملفات وقوالب وكتب مجانية تساعدك على التعلم وتنفيذ مشاريعك بسرعة.",
    icon: "gift",
    badge: "مجاني",
    /**
     * ملاحظة: صفحة /resources تستخدم واجهة عرض وتحميل الموارد المجانية المخصصة
     * وتقرأ بياناتها من ملف data/resources.ts
     */
    items: [],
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
