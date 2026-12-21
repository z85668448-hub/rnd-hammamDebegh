import type { Metadata } from "next";
import { ZafafStudioClient } from "./ZafafStudioClient";
import "./zafaf-studio.css";

export const metadata: Metadata = {
  title: "زفاف ستوديو AI v2.0.0 — مونتاج الأعراس بالذكاء الاصطناعي المحلي | aimen.dev",
  description:
    "تطبيق سطح مكتب لنظام Windows x64 يعمل 100% بدون إنترنت لفرز خام الأعراس (10GB–80GB) وتنظيم خطط العرس الجزائري وتصدير DaVinci Resolve وPremiere XML وFCPXML وEDL.",
  openGraph: {
    type: "website",
    locale: "ar",
    title: "Zafaf Studio AI v2.0.0 — Local Offline Wedding Editing Studio",
    description:
      "تطبيق سطح مكتب تجاري لـ Windows x64 يعمل محلياً بنماذج CLIP وYOLOS ONNX وتسريع NVIDIA NVENC — حمّل النسخة التجريبية المجانية الآن.",
    images: [
      {
        url: "/portfolio/zafaf-studio/studio.jpg",
        alt: "واجهة تطبيق Zafaf Studio AI v2.0.0 لخطط العرس الجزائري",
      },
    ],
  },
};

export default function ZafafStudioPage() {
  return <ZafafStudioClient />;
}
