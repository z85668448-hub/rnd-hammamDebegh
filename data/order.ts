export const orderConfig = {
  /** رقم الواتساب بالصيغة الدولية بدون + أو 00 (0696741267 في الجزائر) */
  whatsappNumber: "213696741267",
  /** عنوان النموذج */
  title: "اطلب موقعك الآن",
  /** وصف مختصر أعلى النموذج */
  subtitle:
    "أدخل بياناتك ووصف مشروعك وسيتحول طلبك مباشرة إلى واتساب لبدء التنفيذ.",
  /** نص زر الإرسال */
  submitLabel: "إرسال الطلب عبر واتساب",
};

export type ProjectOrderPayload = {
  name: string;
  email: string;
  projectDescription: string;
};

export function buildWhatsAppOrderUrl({
  name,
  email,
  projectDescription,
}: ProjectOrderPayload): string {
  const lines = [
    "مرحبًا أيمن، لدي طلب جديد لمشروع:",
    "",
    `الاسم: ${name.trim()}`,
    `البريد الإلكتروني: ${email.trim()}`,
    "وصف المشروع:",
    projectDescription.trim(),
  ];

  const text = encodeURIComponent(lines.join("\n"));
  return `https://wa.me/${orderConfig.whatsappNumber}?text=${text}`;
}
