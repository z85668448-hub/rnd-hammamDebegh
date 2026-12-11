"use client";

import Image from "next/image";
import { useState } from "react";
import type { PortfolioProfileConfig } from "@/data/portfolio/profile";
import { ChevronLeftIcon } from "./icons";
import { ProjectOrderModal } from "./ProjectOrderModal";

type PortfolioProfileCardProps = {
  profile: PortfolioProfileConfig;
};

export function PortfolioProfileCard({ profile }: PortfolioProfileCardProps) {
  const [isOrderOpen, setIsOrderOpen] = useState(false);
  const avatarSrc = profile.avatarUrl.trim();

  return (
    <>
      <section className="portfolio-profile-card" aria-label="البطاقة التعريفية">
        <div className="portfolio-profile-top">
          <div className="portfolio-avatar-ring">
            {avatarSrc ? (
              <Image
                src={avatarSrc}
                alt={profile.fullName}
                width={64}
                height={64}
                className="avatar-image"
                priority
              />
            ) : (
              <span className="portfolio-avatar-fallback" aria-hidden="true">
                {profile.initials}
              </span>
            )}
          </div>

          <div className="portfolio-profile-identity">
            <div className="portfolio-profile-name-row">
              <h2 className="portfolio-profile-name">{profile.fullName}</h2>
              {profile.availabilityBadge.trim() ? (
                <span className="card-badge">{profile.availabilityBadge}</span>
              ) : null}
            </div>

            <div className="portfolio-profile-meta">
              <span>{profile.role}</span>
              {profile.brandName.trim() ? (
                <>
                  <span className="course-meta-dot" aria-hidden="true" />
                  <span dir="ltr">{profile.brandName}</span>
                </>
              ) : null}
            </div>
          </div>
        </div>

        {profile.about.trim() ? (
          <p className="portfolio-profile-about">{profile.about}</p>
        ) : null}

        {profile.ctaLabel.trim() ? (
          <div className="portfolio-profile-actions">
            <button
              type="button"
              className="course-buy-btn portfolio-profile-cta"
              onClick={() => setIsOrderOpen(true)}
            >
              <span>{profile.ctaLabel}</span>
              <ChevronLeftIcon className="icon-sm" />
            </button>
          </div>
        ) : null}
      </section>

      <ProjectOrderModal
        isOpen={isOrderOpen}
        onClose={() => setIsOrderOpen(false)}
      />
    </>
  );
}
