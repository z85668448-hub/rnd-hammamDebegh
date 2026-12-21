"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

const DOWNLOAD_URL =
  "https://github.com/z85668448-hub/zafaf-studio-releases/releases/download/v2.0.0/Zafaf-Studio-Setup-2.0.0-x64.exe";
const RELEASES_URL =
  "https://github.com/z85668448-hub/zafaf-studio-releases/releases/tag/v2.0.0";
const INSTALLER_SHA256 =
  "06D2F44EDB5667EDF91C3448415EEC9A0C422538765463751EF626191C29F068";

type Lang = "ar" | "en";
type Confidence = "high" | "medium" | "low";

type SampleMarker = {
  t: string;
  ar: string;
  en: string;
  conf: Confidence;
};

type SampleClip = {
  id: string;
  tc: string;
  score: number;
  wide: boolean;
  ar: string;
  en: string;
  noteAr: string;
  noteEn: string;
};

type PresetSample = {
  labelAr: string;
  labelEn: string;
  markers: SampleMarker[];
  clips: SampleClip[];
};

const PRESET_DATA: Record<string, PresetSample> = {
  dz_algierois_center: {
    labelAr: "عرس عاصمي / الوسط (كاراكو، شعبي، تصديرة كلاسيكية)",
    labelEn: "Algiers / Center (Karakou, Chaabi, Classic Tesdira)",
    markers: [
      { t: "00:08", ar: "التصديرة — كاراكو عاصمي #1", en: "Tesdira — Karakou #1", conf: "high" },
      { t: "00:34", ar: "التصديرة — إطلالة مقترحة #2", en: "Tesdira — Suggested Look #2", conf: "medium" },
      { t: "01:02", ar: "التصديرة — إطلالة مسائية #3", en: "Tesdira — Evening Look #3", conf: "medium" },
    ],
    clips: [
      { id: "#1", tc: "00:00", score: 91, wide: true, ar: "ليلة الحناء والتحضيرات", en: "Henna Night & Prep", noteAr: "لقطة واسعة مستقرة", noteEn: "Stable wide shot" },
      { id: "#2", tc: "00:08", score: 95, wide: true, ar: "التصديرة (الكاراكو)", en: "La Tesdira (Karakou)", noteAr: "وزن عالٍ للتصديرة", noteEn: "High Tesdira weight" },
      { id: "#3", tc: "00:21", score: 88, wide: false, ar: "الدخلة والزفة / البرزة", en: "Entrée / Zaffa / Barza", noteAr: "لقطة قريبة (تُخفض بالوضع المحافظ)", noteEn: "Close-up (penalized in conservative mode)" },
      { id: "#4", tc: "00:34", score: 92, wide: true, ar: "التصديرة (إطلالة #2)", en: "La Tesdira (Look #2)", noteAr: "اقتراح علامة تغيّر لبسة", noteEn: "Suggested outfit change marker" },
      { id: "#5", tc: "00:49", score: 89, wide: true, ar: "الكعكة والعشاء والبورتريه", en: "Cake, Dinner & Portrait", noteAr: "كشف كعكة عبر YOLOS", noteEn: "Cake detected via YOLOS" },
    ],
  },
  dz_east: {
    labelAr: "عرس شرقي (قسنطيني / عنابي / سطايفي: فرقاني، مالوف)",
    labelEn: "Eastern Algeria (Constantine / Annaba / Setif: Fergani, Malouf)",
    markers: [
      { t: "00:06", ar: "التصديرة — جبة فرقاني #1", en: "Tesdira — Fergani #1", conf: "high" },
      { t: "00:29", ar: "التصديرة — إطلالة شرقية #2", en: "Tesdira — Eastern Look #2", conf: "high" },
    ],
    clips: [
      { id: "#1", tc: "00:00", score: 90, wide: true, ar: "الموكب / الكورتيج", en: "Cortège", noteAr: "لقطة خارجية واضحة", noteEn: "Clear outdoor clip" },
      { id: "#2", tc: "00:06", score: 96, wide: true, ar: "التصديرة (الفرقاني)", en: "La Tesdira (Fergani)", noteAr: "أولوية قصوى للنمط الشرقي", noteEn: "Top priority for Eastern preset" },
      { id: "#3", tc: "00:18", score: 87, wide: false, ar: "الدخلة والمالوف / عيساوة", en: "Entrée & Malouf / Aissaoua", noteAr: "لقطة قريبة للفرقة", noteEn: "Close-up band framing" },
      { id: "#4", tc: "00:29", score: 93, wide: true, ar: "التصديرة (إطلالة #2)", en: "La Tesdira (Look #2)", noteAr: "إضاءة ذهبية متوازنة", noteEn: "Balanced warm lighting" },
      { id: "#5", tc: "00:44", score: 90, wide: true, ar: "الفاتحة والعقد", en: "Fatiha & Contract", noteAr: "مراسم عائلية رسمية", noteEn: "Formal family ceremony" },
    ],
  },
  dz_west_oran: {
    labelAr: "عرس غربي / وهراني (بلوزة وهرانية، إيقاع حيوي)",
    labelEn: "Western / Oran (Blousa Oranaise, Upbeat Rhythm)",
    markers: [
      { t: "00:09", ar: "التصديرة — بلوزة وهرانية #1", en: "Tesdira — Blousa Oranaise #1", conf: "high" },
      { t: "00:31", ar: "التصديرة — إطلالة #2", en: "Tesdira — Outfit #2", conf: "medium" },
    ],
    clips: [
      { id: "#1", tc: "00:00", score: 93, wide: true, ar: "الدخلة والزفة الحيوية", en: "Energetic Zaffa Entrance", noteAr: "إيقاع سريع متزامن", noteEn: "Upbeat rhythmic pacing" },
      { id: "#2", tc: "00:09", score: 95, wide: true, ar: "التصديرة (البلوزة الوهرانية)", en: "La Tesdira (Blousa)", noteAr: "تفاصيل مجوهرات واضحة", noteEn: "Sharp jewelry details" },
      { id: "#3", tc: "00:22", score: 86, wide: false, ar: "الاحتفال والرقص", en: "Celebration & Dance", noteAr: "لقطة قريبة في القاعة", noteEn: "Close ballroom shot" },
      { id: "#4", tc: "00:31", score: 91, wide: true, ar: "التصديرة (إطلالة #2)", en: "La Tesdira (Look #2)", noteAr: "علامة مقترحة للمراجعة", noteEn: "Suggested review marker" },
      { id: "#5", tc: "00:46", score: 89, wide: true, ar: "الكعكة والبورتريه", en: "Cake & Portrait", noteAr: "ختام متوازن", noteEn: "Balanced finale" },
    ],
  },
  dz_kabyle_chaoui: {
    labelAr: "عرس قبايلي / شاوي (جبة قبايلية / ملحفة شاوية)",
    labelEn: "Kabyle / Chaoui (Traditional Heritage)",
    markers: [
      { t: "00:10", ar: "التصديرة — جبة قبايلية / ملحفة #1", en: "Tesdira — Kabyle / Chaoui #1", conf: "high" },
      { t: "00:38", ar: "التصديرة — إطلالة تراثية #2", en: "Tesdira — Heritage Look #2", conf: "low" },
    ],
    clips: [
      { id: "#1", tc: "00:00", score: 92, wide: true, ar: "ليلة الحناء التراثية", en: "Traditional Henna Night", noteAr: "أجواء عائلية دافئة", noteEn: "Warm family atmosphere" },
      { id: "#2", tc: "00:10", score: 94, wide: true, ar: "التصديرة التراثية", en: "Heritage Tesdira", noteAr: "تأطير واسع محافظ", noteEn: "Wide conservative framing" },
      { id: "#3", tc: "00:24", score: 90, wide: true, ar: "الفاتحة وتجمع العائلتين", en: "Fatiha & Family Gathering", noteAr: "لقطة جماعية مستقرة", noteEn: "Steady group framing" },
      { id: "#4", tc: "00:38", score: 85, wide: false, ar: "الزفة والموسيقى التقليدية", en: "Traditional Music & Zaffa", noteAr: "لقطة قريبة (تُخفض بالوضع المحافظ)", noteEn: "Close shot (lowered in conservative mode)" },
      { id: "#5", tc: "00:52", score: 91, wide: true, ar: "العشاء والكعكة", en: "Dinner & Cake", noteAr: "توازن ألوان ممتاز", noteEn: "Great color balance" },
    ],
  },
  dz_modern_mixed: {
    labelAr: "عرس عصري / مختلط",
    labelEn: "Modern / Mixed Wedding",
    markers: [
      { t: "00:12", ar: "التصديرة — إطلالة #1", en: "Tesdira — Look #1", conf: "medium" },
      { t: "00:40", ar: "فستان الزفاف الأبيض #2", en: "White Gown Look #2", conf: "high" },
    ],
    clips: [
      { id: "#1", tc: "00:00", score: 92, wide: true, ar: "البورتريه (Séance Couple)", en: "Couple Portrait Session", noteAr: "إضاءة سينمائية", noteEn: "Cinematic lighting" },
      { id: "#2", tc: "00:12", score: 93, wide: true, ar: "التصديرة المختصرة", en: "Modern Tesdira", noteAr: "انتقال سلس", noteEn: "Smooth transition" },
      { id: "#3", tc: "00:26", score: 89, wide: false, ar: "الدخلة العصرية", en: "Modern Entrance", noteAr: "لقطة متوسطة قريبة", noteEn: "Medium close-up" },
      { id: "#4", tc: "00:40", score: 95, wide: true, ar: "الكعكة والوداع", en: "Cake & Farewell", noteAr: "كشف كعكة مؤكد", noteEn: "Cake detected" },
    ],
  },
  dz_multi_day: {
    labelAr: "خطة متعددة الأيام (الحناء + الموكب + السهرة)",
    labelEn: "Multi-Day Plan (Henna + Cortège + Evening)",
    markers: [
      { t: "00:05", ar: "اليوم 1 — ليلة الحناء", en: "Day 1 — Henna Night", conf: "high" },
      { t: "00:20", ar: "اليوم 2 — الموكب / Cortège", en: "Day 2 — Cortège", conf: "high" },
      { t: "00:35", ar: "السهرة — التصديرة #1", en: "Evening — Tesdira #1", conf: "medium" },
    ],
    clips: [
      { id: "#1", tc: "00:05", score: 92, wide: true, ar: "ليلة الحناء (اليوم 1)", en: "Henna Night (Day 1)", noteAr: "شموع وأجواء دافئة", noteEn: "Candles & warm mood" },
      { id: "#2", tc: "00:20", score: 90, wide: true, ar: "الموكب / الكورتيج (اليوم 2)", en: "Cortège (Day 2)", noteAr: "لقطات خارجية", noteEn: "Outdoor convoy" },
      { id: "#3", tc: "00:35", score: 95, wide: true, ar: "التصديرة الرئيسية", en: "Main Evening Tesdira", noteAr: "ترتيب زمني متعدد الأيام", noteEn: "Multi-day chronological order" },
      { id: "#4", tc: "00:50", score: 88, wide: false, ar: "الزفة والاحتفال", en: "Zaffa & Celebration", noteAr: "لقطة قريبة بالزفة", noteEn: "Close Zaffa clip" },
      { id: "#5", tc: "01:04", score: 93, wide: true, ar: "الكعكة والبورتريه", en: "Cake & Portrait", noteAr: "ختام القصة", noteEn: "Story finale" },
    ],
  },
};

export function ZafafStudioClient() {
  const [lang, setLang] = useState<Lang>("ar");
  const [presetId, setPresetId] = useState<string>("dz_algierois_center");
  const [conservative, setConservative] = useState<boolean>(true);
  const [showMarkers, setShowMarkers] = useState<boolean>(true);
  const [copied, setCopied] = useState<boolean>(false);

  const isAr = lang === "ar";
  const currentPreset = PRESET_DATA[presetId] ?? PRESET_DATA.dz_algierois_center;

  async function handleCopySha() {
    try {
      await navigator.clipboard.writeText(INSTALLER_SHA256);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard may be unavailable in restricted contexts
    }
  }

  return (
    <div className="zs-page" dir={isAr ? "rtl" : "ltr"} lang={lang}>
      <header className="zs-header">
        <div className="zs-container zs-nav">
          <div className="zs-brand">
            <div className="zs-brand-badge">ZS</div>
            <div>
              <div>{isAr ? "زفاف ستوديو AI" : "Zafaf Studio AI"}</div>
              <small className="zs-brand-sub">v2.0.0 • Windows 10/11 x64</small>
            </div>
          </div>

          <div className="zs-nav-actions">
            <Link href="/portfolio" className="zs-nav-link">
              {isAr ? "← العودة لمعرض الأعمال" : "← Back to Portfolio"}
            </Link>
            <a className="zs-nav-link" href="#preview">
              {isAr ? "المعاينة التفاعلية" : "Preview"}
            </a>
            <a className="zs-nav-link" href="#download">
              {isAr ? "التحميل" : "Download"}
            </a>
            <button
              type="button"
              className="zs-btn zs-btn-ghost zs-btn-sm"
              onClick={() => setLang(isAr ? "en" : "ar")}
            >
              {isAr ? "English" : "العربية"}
            </button>
            <a
              className="zs-btn zs-btn-primary zs-btn-sm"
              href={DOWNLOAD_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              {isAr ? "تحميل التجريبي" : "Download Trial"}
            </a>
          </div>
        </div>
      </header>

      <main className="zs-container">
        {/* HERO */}
        <section className="zs-hero">
          <div>
            <div className="zs-pill">
              {isAr
                ? "تطبيق سطح مكتب تجاري • 100% بدون إنترنت"
                : "Commercial Desktop App • 100% Offline"}
            </div>
            <h1 className="zs-h1">
              {isAr ? (
                <>
                  مونتاج شبه آلي للأعراس الجزائرية عبر{" "}
                  <span className="zs-gold">الذكاء الاصطناعي المحلي</span>
                </>
              ) : (
                <>
                  AI-Assisted Wedding Editing with{" "}
                  <span className="zs-gold">Local ONNX Intelligence</span>
                </>
              )}
            </h1>
            <p className="zs-subtitle">
              {isAr
                ? "تطبيق Windows x64 مبني بـ Electron وReact وFFmpeg (NVENC) ونماذج CLIP وYOLOS ONNX المحلية؛ يفرز خام الأعراس الضخم (10GB–80GB) دون نسخ الملفات، يقترح فصول العرس الجزائري وعلامات التصديرة للمراجعة البشرية، ويصدّر MP4 ومشاريع DaVinci Resolve / Premiere XML / FCPXML / EDL."
                : "Standalone Windows x64 desktop studio built with Electron, React, FFmpeg (NVENC), and local CLIP + YOLOS ONNX models. Processes 10GB–80GB raw footage without copying, suggests Algerian wedding chapters and Tesdira markers for human review, and exports MP4 plus DaVinci Resolve / Premiere XML / FCPXML / EDL."}
            </p>
            <div className="zs-cta-row">
              <a
                className="zs-btn zs-btn-primary"
                href={DOWNLOAD_URL}
                target="_blank"
                rel="noopener noreferrer"
              >
                {isAr
                  ? "تحميل المثبت التجريبي (Windows x64)"
                  : "Download Trial Installer (Windows x64)"}
              </a>
              <a className="zs-btn zs-btn-ghost" href="#preview">
                {isAr ? "جرّب المعاينة بالمتصفح" : "Try Interactive Preview"}
              </a>
              <Link className="zs-btn zs-btn-ghost" href="/contact">
                {isAr ? "طلب تفعيل النسخة الكاملة" : "Request Full License"}
              </Link>
            </div>
            <div className="zs-micro">
              <span>
                {isAr
                  ? "● تجربة مجانية 14 يوماً / 5 تصديرات"
                  : "● Built-in 14-day / 5-export Trial"}
              </span>
              <span>
                {isAr
                  ? "● حجم المثبت 369 MB (يشمل FFmpeg ونماذج ONNX)"
                  : "● 369 MB all-in-one installer (FFmpeg + ONNX included)"}
              </span>
              <span>
                {isAr
                  ? "● خصوصية كاملة دون رفع ملفات للسحابة"
                  : "● Zero cloud uploads of client footage"}
              </span>
            </div>
          </div>

          <aside className="zs-spec-card">
            <div className="zs-spec-title">
              <span>{isAr ? "أرقام وأداء مُقاس فعلياً" : "Measured Performance"}</span>
              <span>v2.0.0</span>
            </div>
            <div className="zs-spec-grid">
              <div className="zs-metric">
                <strong>405 ms</strong>
                <small>
                  {isAr
                    ? "إعادة تنظيم 50,000 لقطة عبر كاش .bin وLRU"
                    : "Re-scoring 50,000 shots via .bin + LRU cache"}
                </small>
              </div>
              <div className="zs-metric">
                <strong>10–80 GB</strong>
                <small>
                  {isAr
                    ? "قراءة الخام مباشرة دون نسخ إضافي على القرص"
                    : "Streams raw footage directly without disk copy"}
                </small>
              </div>
              <div className="zs-metric">
                <strong>100% Offline</strong>
                <small>
                  {isAr
                    ? "CLIP + YOLOS ONNX مدمجة بالكامل في المثبت"
                    : "Bundled CLIP + YOLOS ONNX run 100% offline"}
                </small>
              </div>
              <div className="zs-metric">
                <strong>53 / 53</strong>
                <small>
                  {isAr
                    ? "اختبارات وحدة وتكامل وتغليف ناجحة"
                    : "Automated unit, AI & packaging tests passed"}
                </small>
              </div>
            </div>
          </aside>
        </section>

        {/* REAL SCREENSHOT */}
        <section className="zs-section">
          <div className="zs-section-head">
            <div>
              <h2>{isAr ? "لقطة حقيقية من داخل الاستوديو" : "Real Application Screenshot"}</h2>
              <p>
                {isAr
                  ? "واجهة التنظيم الفوري لخطط العرس الجزائري، شريط علامات التصديرة، وتشخيص CLIP وYOLOS المحلي."
                  : "Instant Algerian wedding preset re-scoring, Tesdira markers strip, and local CLIP + YOLOS shot diagnostics."}
              </p>
            </div>
          </div>
          <div className="zs-shot-frame">
            <Image
              src="/portfolio/zafaf-studio/studio.jpg"
              alt={
                isAr
                  ? "واجهة تطبيق Zafaf Studio AI v2.0.0 مع خطط العرس الجزائري وعلامات التصديرة"
                  : "Zafaf Studio AI v2.0.0 interface with Algerian wedding presets and Tesdira markers"
              }
              width={1024}
              height={746}
              className="zs-shot-img"
              priority
            />
          </div>
        </section>

        {/* INTERACTIVE PREVIEW */}
        <section id="preview" className="zs-section">
          <div className="zs-section-head">
            <div>
              <h2>
                {isAr
                  ? "معاينة تفاعلية خفيفة لخطط العرس الجزائري"
                  : "Lightweight Interactive Preview — Algerian Wedding Presets"}
              </h2>
              <p>
                {isAr
                  ? "محاكاة واجهة خفيفة داخل المتصفح ببيانات نموذجية لتجربة الفكرة فوراً من الهاتف أو الكمبيوتر."
                  : "Browser-based UI simulation with sample data so visitors on mobile or desktop can explore the workflow before downloading."}
              </p>
            </div>
            <span className="zs-preview-badge">
              {isAr ? "محاكاة عرض • Sample UI Data" : "Interactive Mockup • Sample Data"}
            </span>
          </div>

          <div className="zs-preview-shell">
            <div className="zs-preview-bar">
              <div className="zs-dots">
                <i />
                <i />
                <i />
              </div>
              <div className="zs-preview-bar-title">
                Zafaf Studio AI — Timeline Re-Scoring Preview
              </div>
              <div className="zs-preview-latency">~1.4 ms (Cached Vectors)</div>
            </div>

            <div className="zs-preview-body">
              <div className="zs-controls-row">
                <div className="zs-control-box">
                  <label htmlFor="zs-preset">
                    {isAr ? "نمط العرس الجزائري" : "Algerian Wedding Preset"}
                  </label>
                  <select
                    id="zs-preset"
                    value={presetId}
                    onChange={(e) => setPresetId(e.target.value)}
                  >
                    {Object.entries(PRESET_DATA).map(([key, item]) => (
                      <option key={key} value={key}>
                        {isAr ? item.labelAr : item.labelEn}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="zs-control-box zs-control-flex">
                  <label className="zs-toggle-line">
                    <span>
                      {isAr
                        ? "الوضع المحافظ / العائلي (تفضيل اللقطات الواسعة)"
                        : "Conservative / Family Mode (favor wide shots)"}
                    </span>
                    <input
                      type="checkbox"
                      checked={conservative}
                      onChange={(e) => setConservative(e.target.checked)}
                    />
                  </label>
                </div>

                <div className="zs-control-box zs-control-flex">
                  <label className="zs-toggle-line">
                    <span>
                      {isAr
                        ? "علامات (Markers) لتغييرات التصديرة"
                        : "Add Tesdira Outfit Change Markers"}
                    </span>
                    <input
                      type="checkbox"
                      checked={showMarkers}
                      onChange={(e) => setShowMarkers(e.target.checked)}
                    />
                  </label>
                </div>
              </div>

              {showMarkers ? (
                <div className="zs-markers-strip">
                  {currentPreset.markers.map((m) => (
                    <div key={`${m.t}-${m.en}`} className="zs-marker-chip">
                      <strong>{m.t}</strong>
                      <span>{isAr ? m.ar : m.en}</span>
                      <span className={`zs-conf zs-conf-${m.conf}`}>{m.conf}</span>
                    </div>
                  ))}
                </div>
              ) : null}

              <div className="zs-timeline-grid">
                {currentPreset.clips.map((c) => {
                  const adj = conservative
                    ? c.wide
                      ? Math.min(99, c.score + 3)
                      : Math.max(55, c.score - 12)
                    : c.score;
                  return (
                    <div key={c.id} className="zs-clip-card">
                      <div className="zs-clip-top">
                        <span>
                          {c.id} • {c.tc}
                        </span>
                        <span className="zs-clip-score">AI {adj}/100</span>
                      </div>
                      <div className="zs-clip-chapter">{isAr ? c.ar : c.en}</div>
                      <div className="zs-clip-note">{isAr ? c.noteAr : c.noteEn}</div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* ARCHITECTURE & HONEST CAPABILITIES */}
        <section className="zs-section">
          <div className="zs-section-head">
            <div>
              <h2>
                {isAr
                  ? "الهندسة التقنية والشفافية الكاملة"
                  : "Engineering Architecture & Honest Scope"}
              </h2>
              <p>
                {isAr
                  ? "مبني كمنتج سطح مكتب مستقل قابل للتوزيع التجاري، مع وصف صادق لقدرات النماذج المحلية وحدودها."
                  : "Built as a standalone commercial desktop product with transparent assistive AI boundaries."}
              </p>
            </div>
          </div>

          <div className="zs-grid-3">
            <div className="zs-card">
              <h3>{isAr ? "ذكاء اصطناعي محلي + كاش .bin" : "Local ONNX AI + .bin Cache"}</h3>
              <ul>
                <li>
                  {isAr
                    ? "تصنيف مشاهد تقديري بـ CLIP ViT-B/32 (ONNX q8) وكشف أشخاص/كعكة بـ YOLOS-tiny."
                    : "Assistive scene scoring via quantized CLIP ViT-B/32 (q8) and person/cake detection via YOLOS-tiny."}
                </li>
                <li>
                  {isAr
                    ? "تخزين المتجهات محلياً (.bin + LRU) لتبديل الأنماط الجزائرية فورياً دون إعادة فحص الفيديو."
                    : "Portable .bin embeddings + bounded LRU allow instant preset switching without re-scanning video."}
                </li>
                <li>
                  {isAr
                    ? "التحقق من سلامة النماذج بـ SHA-256 مع استرجاع تلقائي عند التلف."
                    : "SHA-256 model integrity verification with automatic rollback on corruption."}
                </li>
              </ul>
            </div>

            <div className="zs-card">
              <h3>{isAr ? "تصدير NLE وتسريع NVENC" : "NLE Export & NVENC GPU"}</h3>
              <ul>
                <li>
                  {isAr
                    ? "تسريع التصدير عبر NVIDIA NVENC مع حماية المساحة ومنع التصدير المتزامن غير الآمن."
                    : "NVIDIA NVENC GPU encoding with disk-space guards and concurrent export locking."}
                </li>
                <li>
                  {isAr
                    ? "تصدير Premiere XML وFCPXML وEDL مع علامات التصديرة (تم اختباره فعلياً على DaVinci Resolve 21)."
                    : "Exports Premiere XML, FCPXML, and EDL with Tesdira markers (verified in DaVinci Resolve 21)."}
                </li>
                <li>
                  {isAr
                    ? "إعادة تأطير عمودي 9:16 لـ Reels/Story مع مراجعة وتعديل بشري كامل للتايملاين."
                    : "9:16 vertical smart reframing for Reels/Stories with full manual timeline control."}
                </li>
              </ul>
            </div>

            <div className="zs-card">
              <h3>{isAr ? "أمان، ترخيص، وشفافية" : "Security, Licensing & Honesty"}</h3>
              <ul>
                <li>
                  {isAr
                    ? "ترخيص محلي غير متصل بالإنترنت بتوقيع Ed25519 مرتبط بمعرّف الجهاز، دون قفل مشاريع العميل."
                    : "Offline Ed25519 hardware-bound licensing that never locks users out of recovering their projects."}
                </li>
                <li>
                  {isAr
                    ? "التطبيق لا يتعرف على هوية الأشخاص ولا الكلام، ويقدّم اقتراحات تقديرية قابلة للتعديل اليدوي."
                    : "No facial identity or speech recognition; all AI labels are assistive suggestions."}
                </li>
                <li>
                  {isAr
                    ? "بيانات المشاريع منفصلة تماماً عن مجلد البرنامج وتُحفظ ذرياً مع الترقية الآمنة."
                    : "Atomic project saves stored outside the app folder and preserved across upgrades."}
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* DOWNLOAD & SHA-256 */}
        <section id="download" className="zs-section">
          <div className="zs-download-box">
            <div>
              <div className="zs-pill">
                {isAr
                  ? "النسخة المستقلة لـ Windows 10 / 11 (x64)"
                  : "Standalone Windows 10 / 11 (x64)"}
              </div>
              <h2 className="zs-dl-title">
                {isAr
                  ? "حمّل وجرّب Zafaf Studio AI v2.0.0 مجاناً"
                  : "Download & Try Zafaf Studio AI v2.0.0 Free"}
              </h2>
              <p className="zs-dl-desc">
                {isAr
                  ? "المثبت جاهز للعمل 100% بدون إنترنت بعد التثبيت (يتضمن FFmpeg وFFprobe ونماذج CLIP وYOLOS ONNX الموثّقة). يفتح تلقائياً بوضع تجربة مجانية لمدة 14 يوماً (أو 5 تصديرات)."
                  : "Works 100% offline right after installation (includes FFmpeg, FFprobe, and verified CLIP + YOLOS ONNX models). Starts automatically in 14-day / 5-export Trial mode."}
              </p>

              <div className="zs-cta-row">
                <a
                  className="zs-btn zs-btn-primary"
                  href={DOWNLOAD_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {isAr
                    ? "تحميل Zafaf-Studio-Setup-2.0.0-x64.exe (369 MB)"
                    : "Download Zafaf-Studio-Setup-2.0.0-x64.exe (369 MB)"}
                </a>
                <a
                  className="zs-btn zs-btn-ghost"
                  href={RELEASES_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {isAr ? "صفحة الإصدار (GitHub Releases)" : "View Release on GitHub"}
                </a>
                <Link className="zs-btn zs-btn-ghost" href="/contact">
                  {isAr ? "تواصل لطلب مفتاح التفعيل" : "Contact for License Key"}
                </Link>
              </div>

              <div className="zs-notice">
                {isAr ? (
                  <>
                    <strong>ملاحظة شفافة (Windows SmartScreen):</strong> النسخة التجريبية الحالية غير موقّعة بشهادة Authenticode تجارية بعد. إذا أظهر Windows رسالة حماية عند أول تشغيل، اضغط <em>More info</em> ثم <em>Run anyway</em>، ويمكنك التحقق من بصمة SHA-256 للتأكد من سلامة الملف.
                  </>
                ) : (
                  <>
                    <strong>Transparency Note (Windows SmartScreen):</strong> This trial build is not yet signed with a commercial Authenticode certificate. If Windows shows a SmartScreen prompt, click <em>More info</em> → <em>Run anyway</em>, and verify the SHA-256 checksum.
                  </>
                )}
              </div>
            </div>

            <div>
              <div className="zs-hash-head">
                <strong>SHA-256 Checksum</strong>
                <button
                  type="button"
                  className="zs-btn zs-btn-ghost zs-btn-sm"
                  onClick={handleCopySha}
                >
                  {copied
                    ? isAr
                      ? "تم النسخ ✓"
                      : "Copied ✓"
                    : isAr
                      ? "نسخ البصمة"
                      : "Copy Hash"}
                </button>
              </div>
              <div className="zs-hash-box">{INSTALLER_SHA256}</div>
              <div className="zs-verify-cmd">
                {isAr ? "للتحقق في PowerShell:" : "Verify in PowerShell:"}
                <code>
                  Get-FileHash .\Zafaf-Studio-Setup-2.0.0-x64.exe -Algorithm SHA256
                </code>
              </div>
            </div>
          </div>
        </section>

        <footer className="zs-footer">
          <div>
            {isAr
              ? "© 2026 Zafaf Studio AI — منتج سطح مكتب مستقل ضمن معرض أعمال aimen.dev"
              : "© 2026 Zafaf Studio AI — Standalone desktop product in aimen.dev portfolio"}
          </div>
          <Link href="/portfolio" className="zs-gold">
            {isAr ? "العودة إلى معرض الأعمال" : "Back to Portfolio"}
          </Link>
        </footer>
      </main>
    </div>
  );
}
