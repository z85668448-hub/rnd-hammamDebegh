export type ProjectLinkItem = {
  /** رابط المعاينة المباشرة للمشروع */
  liveUrl: string;
  /** رابط الكود المصدري أو GitHub (اختياري) */
  repoUrl?: string;
  /** نص مخصص لزر زيارة المشروع (اختياري - الافتراضي: "معاينة المشروع") */
  liveLabel?: string;
  /** رابط إجراء ثانوي اختياري (مثل صفحة التواصل لطلب معاينة لوحة التحكم) */
  secondaryUrl?: string;
  /** نص زر الإجراء الثانوي الاختياري */
  secondaryLabel?: string;
};

/**
 * ملف روابط المشاريع فقط.
 * أضف رابط كل مشروع باستخدام نفس معرف المشروع (Project ID) المستخدم في ملفي الصور والوصف.
 */
export const projectLinks: Record<string, ProjectLinkItem> = {
  "aimendevstack": {
    liveUrl: "https://aimendevstack.vercel.app/",
    liveLabel: "زيارة المنصة",
  },
  "zafaf-studio": {
    liveUrl: "/zafaf-studio",
    liveLabel: "معاينة وتحميل التطبيق",
    secondaryUrl:
      "https://github.com/z85668448-hub/zafaf-studio-releases/releases/download/v2.0.0/Zafaf-Studio-Setup-2.0.0-x64.exe",
    secondaryLabel: "تحميل مباشر (Windows)",
  },
  "byte-hub": {
    liveUrl: "https://e-com-pc-store.vercel.app/fr",
    liveLabel: "زيارة المتجر",
  },
  "nextmug-landing": {
    liveUrl: "https://landing-page-p-inky.vercel.app/",
    liveLabel: "معاينة الصفحة",
    secondaryUrl: "/contact",
    secondaryLabel: "طلب معاينة لوحة التحكم",
  },
  "prodev-hub": {
    liveUrl: "https://landing-page-servise.vercel.app/",
    liveLabel: "معاينة الصفحة",
  },
};
