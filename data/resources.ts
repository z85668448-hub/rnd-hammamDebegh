export type FreeResource = {
  /** معرف فريد للمورد المجاني */
  id: string;
  /** عنوان المورد أو الكتاب */
  title: string;
  /** وصف مختصر يوضح فائدة المورد */
  description: string;
  /** نوع المورد (مثل: كتاب رقمي، دليل عملي، قالب) */
  category: string;
  /** الصيغة والتفاصيل (مثل: PDF · 7 فصول) */
  format: string;
  /** مسار صورة الغلاف داخل مجلد public (اختياري) */
  imageUrl?: string;
  /** شارة اختيارية (مثل: جديد، الأكثر تحميلًا) */
  badge?: string;
  /** تمييز بطاقة المورد بصريًا */
  featured?: boolean;
  /**
   * نوع الإجراء:
   * - "download" (افتراضي): ملف قابل للقراءة والتحميل (مثل PDF)
   * - "website": موقع أو أداة ويب تفتح في نافذة جديدة
   */
  actionType?: "download" | "website";
  /** نص مخصص لزر الفتح/الزيارة (اختياري) */
  actionLabel?: string;
  /**
   * رابط الملف داخل مجلد public (مثل /resources/file.pdf) أو رابط خارجي.
   * إذا تُرك فارغًا "" يظهر المورد بحالة "قريبًا".
   */
  downloadUrl: string;
  /** اسم الملف المقترح عند التحميل المباشر (اختياري) */
  downloadFileName?: string;
  /** اجعله false لإظهار المورد بحالة قريبًا */
  available?: boolean;
  /** فعّله لإخفاء المورد مؤقتًا */
  hidden?: boolean;
};

export type ResourcesStoreConfig = {
  /** عنوان صفحة الموارد المجانية */
  title: string;
  /** وصف مختصر أسفل العنوان */
  intro: string;
  /** نص زر التحميل */
  downloadButtonLabel: string;
  /** نص زر القراءة/المعاينة */
  previewButtonLabel: string;
  /** نص زر زيارة الموقع للموارد التي تكون عبارة عن روابط ويب */
  visitButtonLabel: string;
  /** ملاحظة مختصرة أسفل الوصف */
  trustNote: string;
};

export const resourcesStore: ResourcesStoreConfig = {
  title: "أحدث الموارد المجانية",
  intro: "ملفات وقوالب وكتب مجانية تساعدك على التعلم وتنفيذ مشاريعك بسرعة.",
  downloadButtonLabel: "تحميل PDF",
  previewButtonLabel: "قراءة",
  visitButtonLabel: "زيارة الموقع",
  trustNote: "تحميل مجاني ومباشر · بدون تسجيل",
};

/**
 * قائمة الموارد المجانية المعروضة في صفحة /resources.
 * أضف الملفات داخل مجلد public/resources/ وحدّث الروابط هنا في أي وقت.
 */
export const freeResources: FreeResource[] = [
  {
    id: "ai-code-algorithms-prompts",
    title: "برومتات سلسلة خورزميات ai-code",
    description:
      "دليل تفاعلي يضم 10 برومبتات جاهزة للنسخ (سريع واحترافي) لتوجيه الذكاء الاصطناعي لكتابة كود ويب سريع وآمن عبر أهم خوارزميات الويب (الحلقات #01 إلى #10)، مع بحث، متتبّع تقدّم، ومولّد برومبت لمشروعك.",
    category: "مكتبة برومبتات",
    format: "دليل تفاعلي · 10 برومبتات (الحلقات #01–#10)",
    badge: "جديد",
    featured: true,
    actionType: "website",
    actionLabel: "فتح المكتبة التفاعلية",
    available: true,
    downloadUrl: "/resources/ai-code-algorithms-prompts.html",
  },
  {
    id: "web-dev-30-challenges-codes",
    title: "أكواد سلسلة الـ 30 تحدّيًا في تطوير الويب",
    description:
      "مكتبة تفاعلية تضم جميع أكواد سلسلة تيك توك (HTML و CSS و JavaScript) جاهزة للنسخ بضغطة زر، مع إمكانية البحث برقم الحلقة أو الخاصية وحفظ الحلقات المفضلة.",
    category: "مكتبة أكواد",
    format: "موقع تفاعلي · 30 حلقة (HTML · CSS · JS)",
    badge: "جديد",
    featured: true,
    actionType: "website",
    available: true,
    downloadUrl: "https://code-lyart-mu.vercel.app/",
  },
  {
    id: "ai-web-building-guide-for-non-programmers",
    title: "دليل البناء بالذكاء الاصطناعي لغير المبرمجين",
    description:
      "من الفكرة إلى موقع منشور على الإنترنت — يمنحك الخريطة الذهنية الصحيحة لكيفية عمل الويب، وقوالب التوجيه الجاهزة للنسخ، وخطوات النشر المجاني لتحويل فكرتك إلى رابط حقيقي دون كتابة سطر كود.",
    category: "كتاب رقمي",
    format: "PDF · 7 فصول · 7 صفحات",
    imageUrl: "/resources/ai-web-building-guide-for-non-programmers.jpg",
    badge: "جديد",
    featured: true,
    available: true,
    downloadUrl: "/resources/ai-web-building-guide-for-non-programmers.pdf",
    downloadFileName: "ai-web-building-guide-for-non-programmers.pdf",
  },
  {
    id: "web-dev-learning-roadmap",
    title: "خارطة طريق تعلّم تطوير الويب الشاملة",
    description:
      "مسارك العملي المرتّب من الصفر حتى بناء مشاريع حقيقية ونشرها عبر 6 مراحل واضحة من HTML و CSS و JavaScript حتى React و Next.js وقواعد البيانات والنشر، مع سلّم مشاريع وخطة مذاكرة أسبوعية.",
    category: "خارطة طريق",
    format: "PDF · 6 مراحل عملية · 9 صفحات",
    imageUrl: "/resources/web-dev-learning-roadmap.jpg",
    badge: "جديد",
    featured: true,
    available: true,
    downloadUrl: "/resources/web-dev-learning-roadmap.pdf",
    downloadFileName: "web-dev-learning-roadmap.pdf",
  },
  {
    id: "resource-2",
    title: "قوالب وملفات جاهزة للتحميل",
    description: "أدوات وملفات عملية للاستخدام المباشر",
    category: "قوالب وأدوات",
    format: "ملفات جاهزة",
    available: false,
    downloadUrl: "",
  },
];
