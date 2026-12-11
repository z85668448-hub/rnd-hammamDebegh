import { profile } from "@/data/links";

export type PortfolioProfileConfig = {
  /** عنوان صفحة معرض الأعمال */
  pageTitle: string;
  /** وصف مختصر للصفحة وبيانات المشاركة (SEO) */
  pageDescription: string;
  /** الاسم الكامل المعروض في البطاقة التعريفية */
  fullName: string;
  /** الاسم التجاري أو التقني (اختياري) */
  brandName: string;
  /** المسمى الوظيفي */
  role: string;
  /** شارة الحالة (مثل: متاح للعمل) */
  availabilityBadge: string;
  /** نبذة تعريفية قصيرة داخل البطاقة */
  about: string;
  /** مسار الصورة الشخصية داخل مجلد public */
  avatarUrl: string;
  /** أحرف بديلة في حال عدم وجود صورة */
  initials: string;
  /** عنوان قسم المشاريع */
  projectsSectionTitle: string;
  /** نص توضيحي مختصر لقسم المشاريع */
  projectsSectionSubtitle: string;
  /** نص زر التواصل داخل البطاقة التعريفية */
  ctaLabel: string;
};

export const portfolioProfile: PortfolioProfileConfig = {
  pageTitle: "معرض الأعمال",
  pageDescription:
    "معرض أعمال أيمن كعور — مطور ويب متخصص في تصميم وتطوير المواقع والمتاجر الإلكترونية.",
  fullName: "أيمن كعور",
  brandName: profile.name,
  role: "مطور ويب",
  availabilityBadge: "متاح للعمل",
  about:
    "أصمم وأطوّر مواقع ويب سريعة ومتاجر إلكترونية احترافية متجاوبة مع جميع الشاشات ومهيأة للنمو.",
  avatarUrl: profile.avatarUrl,
  initials: profile.initials,
  projectsSectionTitle: "المشاريع",
  projectsSectionSubtitle:
    "مجموعة مختارة من المواقع والمتاجر والمشاريع التي تم تنفيذها.",
  ctaLabel: "اطلب موقعك الآن",
};
