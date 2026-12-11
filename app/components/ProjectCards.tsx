"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { projectDescriptions } from "@/data/portfolio/projectDescriptions";
import {
  projectImages,
  type ProjectImageItem,
} from "@/data/portfolio/projectImages";
import { projectLinks } from "@/data/portfolio/projectLinks";
import {
  ArrowUpLeftIcon,
  CheckIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  CloseIcon,
} from "./icons";

type ResolvedImage = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

type ResolvedProject = {
  id: string;
  title: string;
  description: string;
  clientValue: string;
  category: string;
  note: string;
  tags: string[];
  badge: string;
  featured: boolean;
  images: ResolvedImage[];
  liveUrl: string;
  liveLabel: string;
  secondaryUrl: string;
  secondaryLabel: string;
  repoUrl: string;
};

function normalizeImages(
  items: ProjectImageItem[] | undefined,
  fallbackAlt: string
): ResolvedImage[] {
  if (!items || items.length === 0) {
    return [];
  }

  return items.reduce<ResolvedImage[]>((acc, item) => {
    const src = item.src.trim();
    if (!src) {
      return acc;
    }

    acc.push({
      src,
      alt: item.alt.trim() || fallbackAlt,
      width: item.width ?? 1200,
      height: item.height ?? 750,
    });

    return acc;
  }, []);
}

function getResolvedProjects(): ResolvedProject[] {
  const projectIds = Array.from(
    new Set([
      ...Object.keys(projectDescriptions),
      ...Object.keys(projectImages),
      ...Object.keys(projectLinks),
    ])
  );

  return projectIds.reduce<ResolvedProject[]>((list, id) => {
    const desc = projectDescriptions[id];
    const linkItem = projectLinks[id];

    if (desc?.hidden) {
      return list;
    }

    const title = desc?.title.trim() ?? "";
    const description = desc?.description.trim() ?? "";
    const clientValue = desc?.clientValue?.trim() ?? "";
    const category = desc?.category?.trim() ?? "";
    const note = desc?.note?.trim() ?? "";
    const tags = (desc?.tags ?? [])
      .map((tag) => tag.trim())
      .filter((tag) => tag.length > 0);
    const badge = desc?.badge?.trim() ?? "";
    const images = normalizeImages(
      projectImages[id],
      title || "صورة المشروع"
    );
    const liveUrl = linkItem?.liveUrl.trim() ?? "";
    const liveLabel = linkItem?.liveLabel?.trim() || "معاينة المشروع";
    const secondaryUrl = linkItem?.secondaryUrl?.trim() ?? "";
    const secondaryLabel = linkItem?.secondaryLabel?.trim() || "تواصل معي";
    const repoUrl = linkItem?.repoUrl?.trim() ?? "";

    const hasContent =
      title.length > 0 ||
      description.length > 0 ||
      images.length > 0 ||
      liveUrl.length > 0 ||
      secondaryUrl.length > 0 ||
      repoUrl.length > 0;

    if (!hasContent) {
      return list;
    }

    list.push({
      id,
      title,
      description,
      clientValue,
      category,
      note,
      tags,
      badge,
      featured: Boolean(desc?.featured),
      images,
      liveUrl,
      liveLabel,
      secondaryUrl,
      secondaryLabel,
      repoUrl,
    });

    return list;
  }, []);
}

function ProjectGallery({
  images,
  title,
  featured,
}: {
  images: ResolvedImage[];
  title: string;
  featured: boolean;
}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);
  const touchStartX = useRef<number | null>(null);

  const count = images.length;
  const hasMultiple = count > 1;
  const safeIndex = count > 0 ? activeIndex % count : 0;
  const currentImage = images[safeIndex];

  const showPrev = useCallback(() => {
    if (count <= 1) return;
    setActiveIndex((prev) => (prev - 1 + count) % count);
  }, [count]);

  const showNext = useCallback(() => {
    if (count <= 1) return;
    setActiveIndex((prev) => (prev + 1) % count);
  }, [count]);

  useEffect(() => {
    if (!isLightboxOpen) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setIsLightboxOpen(false);
      } else if (event.key === "ArrowLeft") {
        showNext();
      } else if (event.key === "ArrowRight") {
        showPrev();
      }
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isLightboxOpen, showNext, showPrev]);

  if (count === 0 || !currentImage) {
    return null;
  }

  function handleTouchStart(event: React.TouchEvent<HTMLDivElement>) {
    touchStartX.current = event.touches[0]?.clientX ?? null;
  }

  function handleTouchEnd(event: React.TouchEvent<HTMLDivElement>) {
    if (!hasMultiple || touchStartX.current === null) return;
    const endX = event.changedTouches[0]?.clientX ?? null;
    if (endX === null) return;

    const deltaX = endX - touchStartX.current;
    touchStartX.current = null;

    if (Math.abs(deltaX) < 36) return;
    if (deltaX > 0) {
      showNext();
    } else {
      showPrev();
    }
  }

  return (
    <>
      <div className="project-gallery">
        <div
          className="project-gallery-stage"
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          <button
            type="button"
            className="project-cover-button"
            onClick={() => setIsLightboxOpen(true)}
            aria-label={`تكبير صورة ${title || currentImage.alt}`}
          >
            {images.map((image, index) => {
              const isCurrent = index === safeIndex;
              return (
                <Image
                  key={image.src}
                  src={image.src}
                  alt={image.alt}
                  width={image.width}
                  height={image.height}
                  className={`project-cover${isCurrent ? " is-active" : ""}`}
                  sizes="(max-width: 500px) 100vw, 428px"
                  loading={isCurrent || (featured && index === 0) ? "eager" : "lazy"}
                  aria-hidden={!isCurrent}
                />
              );
            })}
          </button>

          {hasMultiple ? (
            <>
              <button
                type="button"
                className="project-nav-btn is-prev"
                onClick={showPrev}
                aria-label="الصورة السابقة"
              >
                <ChevronRightIcon className="icon-sm" />
              </button>

              <button
                type="button"
                className="project-nav-btn is-next"
                onClick={showNext}
                aria-label="الصورة التالية"
              >
                <ChevronLeftIcon className="icon-sm" />
              </button>

              <span className="project-gallery-counter" dir="ltr">
                {safeIndex + 1} / {count}
              </span>
            </>
          ) : null}
        </div>

        {hasMultiple ? (
          <div
            className="project-thumbnails"
            role="tablist"
            aria-label="صور المشروع"
          >
            {images.map((image, index) => {
              const isSelected = index === safeIndex;
              return (
                <button
                  key={image.src}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  aria-label={`عرض الصورة ${index + 1} من ${count}`}
                  className={`project-thumb-btn${isSelected ? " is-active" : ""}`}
                  onClick={() => setActiveIndex(index)}
                >
                  <Image
                    src={image.src}
                    alt={image.alt}
                    width={image.width}
                    height={image.height}
                    className="project-thumb-image"
                    sizes="140px"
                  />
                </button>
              );
            })}
          </div>
        ) : null}
      </div>

      {isLightboxOpen ? (
        <div
          className="project-lightbox-backdrop"
          onClick={() => setIsLightboxOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label={title || currentImage.alt}
        >
          <div
            className="project-lightbox-dialog"
            onClick={(event) => event.stopPropagation()}
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
          >
            <div className="project-lightbox-bar">
              <span className="project-lightbox-title">{title}</span>
              <div className="project-lightbox-controls">
                {hasMultiple ? (
                  <span className="project-lightbox-counter" dir="ltr">
                    {safeIndex + 1} / {count}
                  </span>
                ) : null}
                <button
                  type="button"
                  className="project-lightbox-close"
                  onClick={() => setIsLightboxOpen(false)}
                  aria-label="إغلاق المعاينة"
                >
                  <CloseIcon className="icon-sm" />
                </button>
              </div>
            </div>

            <div className="project-lightbox-stage">
              <Image
                key={currentImage.src}
                src={currentImage.src}
                alt={currentImage.alt}
                width={currentImage.width}
                height={currentImage.height}
                className="project-lightbox-image"
                sizes="100vw"
              />

              {hasMultiple ? (
                <>
                  <button
                    type="button"
                    className="project-nav-btn is-prev"
                    onClick={showPrev}
                    aria-label="الصورة السابقة"
                  >
                    <ChevronRightIcon className="icon-sm" />
                  </button>

                  <button
                    type="button"
                    className="project-nav-btn is-next"
                    onClick={showNext}
                    aria-label="الصورة التالية"
                  >
                    <ChevronLeftIcon className="icon-sm" />
                  </button>
                </>
              ) : null}
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}

export function ProjectCards() {
  const projects = getResolvedProjects();

  if (projects.length === 0) {
    return (
      <div className="empty-state">
        <p>سيتم إضافة المشاريع قريبًا.</p>
      </div>
    );
  }

  return (
    <div className="projects-stack">
      {projects.map((project) => {
        const isLiveInternal = project.liveUrl.startsWith("/");
        const isSecondaryInternal = project.secondaryUrl.startsWith("/");
        const isRepoInternal = project.repoUrl.startsWith("/");
        const hasLinks =
          project.liveUrl.length > 0 ||
          project.secondaryUrl.length > 0 ||
          project.repoUrl.length > 0;

        return (
          <article
            key={project.id}
            className={`project-card${project.featured ? " is-featured" : ""}`}
          >
            <ProjectGallery
              images={project.images}
              title={project.title}
              featured={project.featured}
            />

            {project.category || project.badge ? (
              <div className="product-top">
                {project.category ? (
                  <span className="course-level">{project.category}</span>
                ) : null}
                {project.badge ? (
                  <span className="card-badge">{project.badge}</span>
                ) : null}
              </div>
            ) : null}

            {project.title ? (
              <h3 className="product-title" dir="auto">
                {project.title}
              </h3>
            ) : null}

            {project.description ? (
              <p className="product-description">{project.description}</p>
            ) : null}

            {project.clientValue ? (
              <div className="project-value">
                <span className="project-value-icon" aria-hidden="true">
                  <CheckIcon className="icon-xs" />
                </span>
                <p className="project-value-text">
                  <strong>القيمة للعميل: </strong>
                  {project.clientValue}
                </p>
              </div>
            ) : null}

            {project.note ? (
              <p className="project-note">{project.note}</p>
            ) : null}

            {project.tags.length > 0 ? (
              <ul className="project-tags" aria-label="مميزات المشروع">
                {project.tags.map((tag) => (
                  <li key={tag} className="project-tag" dir="auto">
                    {tag}
                  </li>
                ))}
              </ul>
            ) : null}

            <div className="project-footer">
              {hasLinks ? (
                <div className="project-actions">
                  {project.liveUrl ? (
                    isLiveInternal ? (
                      <Link
                        href={project.liveUrl}
                        className="course-buy-btn product-buy-btn"
                      >
                        <span>{project.liveLabel}</span>
                        <ChevronLeftIcon className="icon-sm" />
                      </Link>
                    ) : (
                      <a
                        href={project.liveUrl}
                        className="course-buy-btn product-buy-btn"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <span>{project.liveLabel}</span>
                        <ArrowUpLeftIcon className="icon-sm" />
                      </a>
                    )
                  ) : null}

                  {project.secondaryUrl ? (
                    isSecondaryInternal ? (
                      <Link
                        href={project.secondaryUrl}
                        className="resource-preview-btn"
                      >
                        <span>{project.secondaryLabel}</span>
                        <ChevronLeftIcon className="icon-xs" />
                      </Link>
                    ) : (
                      <a
                        href={project.secondaryUrl}
                        className="resource-preview-btn"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <span>{project.secondaryLabel}</span>
                        <ArrowUpLeftIcon className="icon-xs" />
                      </a>
                    )
                  ) : null}

                  {project.repoUrl ? (
                    isRepoInternal ? (
                      <Link
                        href={project.repoUrl}
                        className="resource-preview-btn"
                      >
                        <span>الكود المصدري</span>
                        <ChevronLeftIcon className="icon-xs" />
                      </Link>
                    ) : (
                      <a
                        href={project.repoUrl}
                        className="resource-preview-btn"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <span>الكود المصدري</span>
                        <ArrowUpLeftIcon className="icon-xs" />
                      </a>
                    )
                  ) : null}
                </div>
              ) : (
                <span
                  className="course-buy-btn is-disabled"
                  aria-disabled="true"
                >
                  الرابط قريبًا
                </span>
              )}
            </div>
          </article>
        );
      })}
    </div>
  );
}
