import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { categories, getCategoryBySlug, profile } from "@/data/links";
import {
  ArrowRightIcon,
  ArrowUpLeftIcon,
  ChevronLeftIcon,
  LinkCategoryIcon,
} from "../components/icons";
import { ShareButton } from "../components/ShareButton";

type CategoryPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return categories
    .filter(
      (category) =>
        !category.hidden &&
        !category.directHref?.trim() &&
        category.slug !== "courses" &&
        category.slug !== "products" &&
        category.slug !== "resources"
    )
    .map((category) => ({ slug: category.slug }));
}

export async function generateMetadata({
  params,
}: CategoryPageProps): Promise<Metadata> {
  const { slug } = await params;
  const category = getCategoryBySlug(slug);

  if (!category) {
    return {
      title: profile.siteTitle,
    };
  }

  const title = `${category.title} | ${profile.name}`;
  const description = category.pageIntro || category.description;

  return {
    title,
    description,
    openGraph: {
      type: "website",
      locale: "ar",
      title,
      description,
      images: profile.avatarUrl
        ? [{ url: profile.avatarUrl, width: 170, height: 170, alt: profile.name }]
        : undefined,
    },
    twitter: {
      card: "summary",
      title,
      description,
    },
  };
}

export default async function CategoryPage({ params }: CategoryPageProps) {
  const { slug } = await params;
  const category = getCategoryBySlug(slug);

  if (!category) {
    notFound();
  }

  if (category.directHref?.trim()) {
    redirect(category.directHref.trim());
  }

  const visibleItems = category.items.filter((item) => !item.hidden);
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

          <ShareButton title={`${category.title} | ${profile.name}`} />
        </div>

        <header className="category-header">
          <div className="category-icon-badge" aria-hidden="true">
            <LinkCategoryIcon name={category.icon} className="icon-md" />
          </div>
          <h1 className="category-title">{category.title}</h1>
          <p className="category-intro">
            {category.pageIntro || category.description}
          </p>
        </header>

        <section className="links-stack" aria-label={`روابط ${category.title}`}>
          {visibleItems.length === 0 ? (
            <div className="empty-state">
              <p>سيتم إضافة الروابط في هذا القسم قريبًا.</p>
              <Link href="/" className="empty-back-link">
                العودة إلى جميع الأقسام
              </Link>
            </div>
          ) : (
            visibleItems.map((item) => {
              const href = item.href.trim();
              const isActive = href.length > 0;
              const isInternalLink = href.startsWith("/");
              const isDirectProtocol =
                href.startsWith("mailto:") || href.startsWith("tel:");
              const cardClass = [
                "bio-card",
                isActive ? "is-active" : "is-pending",
              ].join(" ");

              const cardInner = (
                <>
                  <span className="card-icon" aria-hidden="true">
                    <LinkCategoryIcon
                      name={item.icon ?? category.icon}
                      className="icon-md"
                    />
                  </span>

                  <span className="card-content">
                    <span className="card-title-row">
                      <strong className="card-title">{item.title}</strong>
                      {item.badge ? (
                        <span className="card-badge">{item.badge}</span>
                      ) : null}
                    </span>
                    {item.description ? (
                      <span className="card-description">
                        {item.description}
                      </span>
                    ) : null}
                  </span>

                  {isActive ? (
                    <span className="card-arrow" aria-hidden="true">
                      {isInternalLink ? (
                        <ChevronLeftIcon className="icon-sm" />
                      ) : (
                        <ArrowUpLeftIcon className="icon-sm" />
                      )}
                    </span>
                  ) : (
                    <span className="card-soon">قريبًا</span>
                  )}
                </>
              );

              if (isActive && isInternalLink) {
                return (
                  <Link key={item.id} href={href} className={cardClass}>
                    {cardInner}
                  </Link>
                );
              }

              if (isActive) {
                return (
                  <a
                    key={item.id}
                    href={href}
                    className={cardClass}
                    target={isDirectProtocol ? undefined : "_blank"}
                    rel={
                      isDirectProtocol
                        ? undefined
                        : item.sponsored
                          ? "noopener noreferrer sponsored"
                          : "noopener noreferrer"
                    }
                  >
                    {cardInner}
                  </a>
                );
              }

              return (
                <div key={item.id} className={cardClass} aria-disabled="true">
                  {cardInner}
                </div>
              );
            })
          )}
        </section>

        {profile.footerNote.trim() ? (
          <footer className="bio-footer">{profile.footerNote}</footer>
        ) : null}
      </div>
    </main>
  );
}
