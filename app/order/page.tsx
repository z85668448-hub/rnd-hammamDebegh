import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { profile } from "@/data/links";
import { orderConfig } from "@/data/order";
import { portfolioProfile } from "@/data/portfolio/profile";
import { ArrowRightIcon, LinkCategoryIcon } from "../components/icons";
import { ProjectOrderForm } from "../components/ProjectOrderForm";
import { ShareButton } from "../components/ShareButton";

const pageTitle = `${orderConfig.title} | ${portfolioProfile.fullName}`;

export const metadata: Metadata = {
  title: pageTitle,
  description: orderConfig.subtitle,
  openGraph: {
    type: "website",
    locale: "ar",
    title: pageTitle,
    description: orderConfig.subtitle,
    images: profile.avatarUrl
      ? [
          {
            url: profile.avatarUrl,
            width: 170,
            height: 170,
            alt: portfolioProfile.fullName,
          },
        ]
      : undefined,
  },
  twitter: {
    card: "summary",
    title: pageTitle,
    description: orderConfig.subtitle,
  },
};

export default function OrderPage() {
  const avatarSrc = profile.avatarUrl.trim();

  return (
    <main className="bio-page" dir="rtl">
      <div className="bio-shell">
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

        <header className="category-header">
          <div className="category-icon-badge" aria-hidden="true">
            <LinkCategoryIcon name="services" className="icon-md" />
          </div>
          <h1 className="category-title">{orderConfig.title}</h1>
          <p className="category-intro">{orderConfig.subtitle}</p>
        </header>

        <section className="order-card" aria-label="نموذج طلب مشروع">
          <ProjectOrderForm />
        </section>
      </div>
    </main>
  );
}
