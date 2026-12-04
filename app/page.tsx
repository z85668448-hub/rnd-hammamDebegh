import Image from "next/image";
import Link from "next/link";
import { categories, profile, socials } from "@/data/links";
import {
  ArrowUpLeftIcon,
  ChevronLeftIcon,
  LinkCategoryIcon,
  SocialIcon,
} from "./components/icons";
import { ShareButton } from "./components/ShareButton";

export default function Home() {
  const visibleCategories = categories.filter((category) => !category.hidden);
  const activeSocials = socials.filter((item) => item.href.trim().length > 0);
  const avatarSrc = profile.avatarUrl.trim();

  return (
    <main className="bio-page" dir="rtl">
      <div className="bio-shell">
        <div className="bio-topbar">
          <ShareButton title={profile.name} />
        </div>

        <header className="bio-header">
          <div className="avatar-ring">
            {avatarSrc ? (
              <Image
                src={avatarSrc}
                alt={profile.name}
                width={88}
                height={88}
                className="avatar-image"
                priority
              />
            ) : (
              <span className="avatar-fallback" aria-hidden="true">
                {profile.initials}
              </span>
            )}
          </div>

          <h1 className="bio-name" dir="ltr">
            {profile.name}
          </h1>

          {profile.handle.trim() ? (
            <p className="bio-handle" dir="ltr">
              @{profile.handle.trim()}
            </p>
          ) : null}

          {profile.bio.trim() ? <p className="bio-text">{profile.bio}</p> : null}

          {activeSocials.length > 0 ? (
            <nav className="social-row" aria-label="حسابات التواصل الاجتماعي">
              {activeSocials.map((social) => {
                const href = social.href.trim();
                const isDirectProtocol =
                  href.startsWith("mailto:") || href.startsWith("tel:");

                return (
                  <a
                    key={social.platform}
                    href={href}
                    className="social-link"
                    aria-label={social.label}
                    title={social.label}
                    target={isDirectProtocol ? undefined : "_blank"}
                    rel={isDirectProtocol ? undefined : "noopener noreferrer"}
                  >
                    <SocialIcon platform={social.platform} className="icon-md" />
                  </a>
                );
              })}
            </nav>
          ) : null}
        </header>

        <section className="links-stack" aria-label="الأقسام والروابط">
          {visibleCategories.map((category) => {
            const directHref = category.directHref?.trim() ?? "";
            const cardClass = [
              "bio-card",
              "is-active",
              category.featured ? "is-featured" : "",
            ]
              .filter(Boolean)
              .join(" ");

            const cardInner = (
              <>
                <span className="card-icon" aria-hidden="true">
                  <LinkCategoryIcon name={category.icon} className="icon-md" />
                </span>

                <span className="card-content">
                  <span className="card-title-row">
                    <strong className="card-title">{category.title}</strong>
                    {category.badge ? (
                      <span className="card-badge">{category.badge}</span>
                    ) : null}
                  </span>
                  {category.description ? (
                    <span className="card-description">
                      {category.description}
                    </span>
                  ) : null}
                </span>

                <span className="card-arrow" aria-hidden="true">
                  {directHref ? (
                    <ArrowUpLeftIcon className="icon-sm" />
                  ) : (
                    <ChevronLeftIcon className="icon-sm" />
                  )}
                </span>
              </>
            );

            if (directHref) {
              return (
                <a
                  key={category.slug}
                  href={directHref}
                  className={cardClass}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {cardInner}
                </a>
              );
            }

            return (
              <Link
                key={category.slug}
                href={`/${category.slug}`}
                className={cardClass}
              >
                {cardInner}
              </Link>
            );
          })}
        </section>

        {profile.footerNote.trim() ? (
          <footer className="bio-footer">{profile.footerNote}</footer>
        ) : null}
      </div>
    </main>
  );
}
