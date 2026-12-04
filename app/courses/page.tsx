import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { coursesForSale, coursesStore } from "@/data/courses";
import { profile } from "@/data/links";
import { CoursesCatalog } from "../components/CoursesCatalog";
import { ArrowRightIcon, LinkCategoryIcon } from "../components/icons";
import { ShareButton } from "../components/ShareButton";

const pageTitle = `${coursesStore.title} | ${profile.name}`;

export const metadata: Metadata = {
  title: pageTitle,
  description: coursesStore.intro,
  openGraph: {
    type: "website",
    locale: "ar",
    title: pageTitle,
    description: coursesStore.intro,
    images: profile.avatarUrl
      ? [{ url: profile.avatarUrl, width: 170, height: 170, alt: profile.name }]
      : undefined,
  },
  twitter: {
    card: "summary",
    title: pageTitle,
    description: coursesStore.intro,
  },
};

export default function CoursesPage() {
  const visibleCourses = coursesForSale.filter((course) => !course.hidden);
  const avatarSrc = profile.avatarUrl.trim();

  return (
    <main className="bio-page" dir="rtl">
      <div className="bio-shell">
        <div className="subpage-topbar">
          <Link href="/" className="back-button" aria-label="العودة للرئيسية">
            <ArrowRightIcon className="icon-sm" />
            <span>رجوع</span>
          </Link>

          <Link href="/" className="mini-brand" aria-label={profile.name}>
            {avatarSrc ? (
              <Image
                src={avatarSrc}
                alt={profile.name}
                width={26}
                height={26}
                className="mini-avatar"
              />
            ) : null}
            <span dir="ltr">{profile.name}</span>
          </Link>

          <ShareButton title={pageTitle} />
        </div>

        <header className="category-header courses-header">
          <div className="category-icon-badge" aria-hidden="true">
            <LinkCategoryIcon name="course" className="icon-md" />
          </div>
          <h1 className="category-title">{coursesStore.title}</h1>
          <p className="category-intro">{coursesStore.intro}</p>
          {coursesStore.trustNote.trim() ? (
            <p className="courses-trust-note">{coursesStore.trustNote}</p>
          ) : null}
        </header>

        <CoursesCatalog courses={visibleCourses} config={coursesStore} />

        {profile.footerNote.trim() ? (
          <footer className="bio-footer">{profile.footerNote}</footer>
        ) : null}
      </div>
    </main>
  );
}
