import Link from "next/link";
import { profile } from "@/data/links";

export default function NotFound() {
  return (
    <main className="bio-page" dir="rtl">
      <div className="bio-shell not-found-shell">
        <div className="empty-state">
          <h1 className="category-title">الصفحة غير موجودة</h1>
          <p>يمكنك العودة إلى الصفحة الرئيسية لتصفح جميع روابط {profile.name}.</p>
          <Link href="/" className="empty-back-link">
            العودة إلى الرئيسية
          </Link>
        </div>
      </div>
    </main>
  );
}
