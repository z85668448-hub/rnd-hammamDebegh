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
  /** ملاحظة مختصرة أسفل الوصف */
  trustNote: string;
};

export const resourcesStore: ResourcesStoreConfig = {
  title: "أحدث الموارد المجانية",
  intro: "ملفات وقوالب وكتب مجانية تساعدك على التعلم وتنفيذ مشاريعك بسرعة.",
  downloadButtonLabel: "تحميل PDF",
  previewButtonLabel: "قراءة",
  trustNote: "تحميل مجاني ومباشر · بدون تسجيل",
};

/**
 * قائمة الموارد المجانية المعروضة في صفحة /resources.
 * أضف الملفات داخل مجلد public/resources/ وحدّث الروابط هنا في أي وقت.
 */
export const freeResources: FreeResource[] = [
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
