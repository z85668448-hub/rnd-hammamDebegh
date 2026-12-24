export type ProjectImageItem = {
  /** مسار صورة المشروع داخل مجلد public/portfolio/ */
  src: string;
  /** النص البديل للصورة لتحسين الوصول و SEO */
  alt: string;
  /** عرض الصورة بالبكسل (اختياري - الافتراضي 1200) */
  width?: number;
  /** ارتفاع الصورة بالبكسل (اختياري - الافتراضي 750) */
  height?: number;
};

/**
 * ملف صور المشاريع فقط.
 * أضف صورة واحدة أو أكثر لكل مشروع باستخدام نفس معرف المشروع (Project ID) المستخدم في ملفي الروابط والوصف.
 */
export const projectImages: Record<string, ProjectImageItem[]> = {
  "aimendevstack": [
    {
      src: "/portfolio/aimendevstack/hero.jpg",
      alt: "الواجهة الرئيسية لمنصة ومدونة Aimen.dev Stack باللغة العربية مع دعم 3 لغات",
      width: 1024,
      height: 683,
    },
    {
      src: "/portfolio/aimendevstack/articles.jpg",
      alt: "قسم أحدث المقالات الهندسية مع البحث والتصفية حسب التصنيف في Aimen.dev Stack",
      width: 1024,
      height: 683,
    },
    {
      src: "/portfolio/aimendevstack/products-dark.jpg",
      alt: "قسم المنتجات الرقمية بالوضع الداكن في منصة Aimen.dev Stack",
      width: 1024,
      height: 683,
    },
  ],
  "zafaf-studio": [
    {
      src: "/portfolio/zafaf-studio/studio.jpg",
      alt: "واجهة تطبيق Zafaf Studio AI v2.0.0 لخطط الأعراس الجزائرية وعلامات التصديرة",
      width: 1024,
      height: 746,
    },
  ],
  "byte-hub": [
    {
      src: "/portfolio/byte-hub/hero.jpg",
      alt: "الواجهة الرئيسية لمتجر Byte Hub لحواسيب الألعاب والعتاد التقني",
      width: 1024,
      height: 683,
    },
    {
      src: "/portfolio/byte-hub/categories.jpg",
      alt: "أقسام ومميزات متجر Byte Hub",
      width: 1024,
      height: 650,
    },
    {
      src: "/portfolio/byte-hub/products.jpg",
      alt: "قائمة المنتجات الأكثر مبيعًا في متجر Byte Hub",
      width: 1024,
      height: 682,
    },
  ],
  "nextmug-landing": [
    {
      src: "/portfolio/nextmug-landing/hero.jpg",
      alt: "الواجهة الرئيسية لصفحة هبوط منتج Nextmug سخان الأكواب الذكي",
      width: 1024,
      height: 705,
    },
    {
      src: "/portfolio/nextmug-landing/gallery.jpg",
      alt: "معرض صور منتج Nextmug من جميع الزوايا",
      width: 1024,
      height: 657,
    },
    {
      src: "/portfolio/nextmug-landing/features.png",
      alt: "قسم مميزات المنتج لماذا تختارنا في صفحة هبوط Nextmug",
      width: 1024,
      height: 666,
    },
    {
      src: "/portfolio/nextmug-landing/how-to-order.png",
      alt: "قسم خطوات الطلب والدفع عند الاستلام",
      width: 1024,
      height: 563,
    },
    {
      src: "/portfolio/nextmug-landing/faq.png",
      alt: "قسم الأسئلة الشائعة حول منتج Nextmug",
      width: 1024,
      height: 552,
    },
    {
      src: "/portfolio/nextmug-landing/order-form.png",
      alt: "نموذج الطلب السريع مع ملخص الطلب والإرسال عبر واتساب",
      width: 1024,
      height: 727,
    },
  ],
  "prodev-hub": [
    {
      src: "/portfolio/prodev-hub/hero.jpg",
      alt: "الواجهة الرئيسية لصفحة خدمات تطوير المواقع proDev Hub",
      width: 1024,
      height: 734,
    },
    {
      src: "/portfolio/prodev-hub/process.jpg",
      alt: "قسم خطوات العمل وتطبيقات الهاتف في proDev Hub",
      width: 1024,
      height: 662,
    },
    {
      src: "/portfolio/prodev-hub/services.png",
      alt: "قسم الخدمات المقدمة في proDev Hub",
      width: 1024,
      height: 495,
    },
    {
      src: "/portfolio/prodev-hub/testimonials.png",
      alt: "إحصائيات الثقة وآراء العملاء في proDev Hub",
      width: 1024,
      height: 613,
    },
    {
      src: "/portfolio/prodev-hub/pricing.jpg",
      alt: "جدول باقات الأسعار في صفحة خدمات proDev Hub",
      width: 1024,
      height: 684,
    },
  ],
};
