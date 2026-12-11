import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { profile } from "@/data/links";
import { portfolioProfile } from "@/data/portfolio/profile";
import { ArrowRightIcon, LinkCategoryIcon } from "../components/icons";
import { PortfolioProfileCard } from "../components/PortfolioProfileCard";
import { ProjectCards } from "../components/ProjectCards";
import { ShareButton } from "../components/ShareButton";

const pageTitle = `${portfolioProfile.pageTitle} | ${portfolioProfile.fullName}`;

export const metadata: Metadata = {
  title: pageTitle,
  description: portfolioProfile.pageDescription,
  openGraph: {
    type: "website",
    locale: "ar",
    title: pageTitle,
    description: portfolioProfile.pageDescription,
    images: profile.avatarUrl
      ? [{ url: profile.avatarUrl, width: 170, height: 170, alt: portfolioProfile.fullName }]
      : undefined,
  },
  twitter: {
    card: "summary",
    title: pageTitle,
    description: portfolioProfile.pageDescription,
  },
};

export default function PortfolioPage() {
  const avatarSrc = profile.avatarUrl.trim();

  return (
    <main className="bio-page" dir="rtl">
      <div className="bio-shell portfolio-shell">
        <div className="subpage-topbar">
          <Link
            href="/services"
            className="back-button"
            aria-label="العودة إلى الخدمات"
          >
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

        <header className="category-header portfolio-header">
          <div className="category-icon-badge" aria-hidden="true">
            <LinkCategoryIcon name="services" className="icon-md" />
          </div>
          <h1 className="category-title">{portfolioProfile.pageTitle}</h1>
        </header>

        <PortfolioProfileCard profile={portfolioProfile} />

        <section
          className="portfolio-projects-section"
          aria-labelledby="portfolio-projects-heading"
        >
          <div className="portfolio-section-header">
            <h2
              id="portfolio-projects-heading"
              className="portfolio-section-title"
            >
              {portfolioProfile.projectsSectionTitle}
            </h2>
            {portfolioProfile.projectsSectionSubtitle.trim() ? (
              <p className="portfolio-section-subtitle">
                {portfolioProfile.projectsSectionSubtitle}
              </p>
            ) : null}
          </div>

          <ProjectCards />
        </section>
      </div>
    </main>
  );
}
