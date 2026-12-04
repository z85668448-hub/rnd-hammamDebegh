"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import type { CourseProduct, CoursesStoreConfig } from "@/data/courses";
import {
  ArrowUpLeftIcon,
  CheckIcon,
  ChevronLeftIcon,
  ClockIcon,
  CloseIcon,
  PlayCircleIcon,
} from "./icons";

type CoursesCatalogProps = {
  courses: CourseProduct[];
  config: CoursesStoreConfig;
};

export function CoursesCatalog({ courses, config }: CoursesCatalogProps) {
  const [selectedCourse, setSelectedCourse] = useState<CourseProduct | null>(
    null
  );

  useEffect(() => {
    if (!selectedCourse) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setSelectedCourse(null);
      }
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedCourse]);

  if (courses.length === 0) {
    return (
      <div className="empty-state">
        <p>سيتم إضافة الدورات المتاحة للبيع قريبًا.</p>
        <Link href="/" className="empty-back-link">
          العودة إلى الرئيسية
        </Link>
      </div>
    );
  }

  return (
    <>
      <section className="courses-stack" aria-label="قائمة الدورات المتاحة للبيع">
        {courses.map((course) => {
          const isAvailable = course.available !== false;
          const checkoutUrl =
            course.buyUrl.trim() || config.fallbackOrderUrl.trim();
          const isDirectProtocol =
            checkoutUrl.startsWith("mailto:") || checkoutUrl.startsWith("tel:");

          return (
            <article
              key={course.id}
              className={`course-card${course.featured ? " is-featured" : ""}${
                !isAvailable ? " is-coming-soon" : ""
              }`}
            >
              <div className="course-top">
                <span className="course-level">{course.level}</span>
                {course.badge ? (
                  <span className="card-badge">{course.badge}</span>
                ) : null}
              </div>

              <h2 className="course-title">{course.title}</h2>
              <p className="course-description">{course.description}</p>

              <div className="course-meta" aria-label="تفاصيل الدورة">
                <span className="course-meta-item">
                  <ClockIcon className="icon-sm" />
                  <span>{course.duration}</span>
                </span>
                <span className="course-meta-dot" aria-hidden="true" />
                <span className="course-meta-item">
                  <PlayCircleIcon className="icon-sm" />
                  <span>{course.lessonsCount}</span>
                </span>
              </div>

              {course.highlights.length > 0 ? (
                <ul className="course-highlights">
                  {course.highlights.map((point, index) => (
                    <li key={index} className="course-highlight-item">
                      <span className="course-check" aria-hidden="true">
                        <CheckIcon className="icon-xs" />
                      </span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              ) : null}

              <div className="course-footer">
                <div className="course-price-group">
                  <span className="course-price">{course.price}</span>
                  {course.originalPrice?.trim() ? (
                    <del className="course-original-price">
                      {course.originalPrice}
                    </del>
                  ) : null}
                </div>

                {!isAvailable ? (
                  <span className="course-buy-btn is-disabled" aria-disabled="true">
                    قريبًا
                  </span>
                ) : checkoutUrl ? (
                  <a
                    href={checkoutUrl}
                    className="course-buy-btn"
                    target={isDirectProtocol ? undefined : "_blank"}
                    rel={isDirectProtocol ? undefined : "noopener noreferrer"}
                  >
                    <span>{config.buyButtonLabel}</span>
                    <ArrowUpLeftIcon className="icon-sm" />
                  </a>
                ) : (
                  <button
                    type="button"
                    className="course-buy-btn"
                    onClick={() => setSelectedCourse(course)}
                  >
                    <span>{config.buyButtonLabel}</span>
                    <ChevronLeftIcon className="icon-sm" />
                  </button>
                )}
              </div>
            </article>
          );
        })}
      </section>

      {selectedCourse ? (
        <div
          className="course-modal-backdrop"
          onClick={() => setSelectedCourse(null)}
        >
          <div
            className="course-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="course-modal-title"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="course-modal-header">
              <div className="course-top">
                <span className="course-level">{selectedCourse.level}</span>
                {selectedCourse.badge ? (
                  <span className="card-badge">{selectedCourse.badge}</span>
                ) : null}
              </div>
              <button
                type="button"
                className="course-modal-close"
                onClick={() => setSelectedCourse(null)}
                aria-label="إغلاق"
              >
                <CloseIcon className="icon-sm" />
              </button>
            </div>

            <h2 id="course-modal-title" className="course-modal-title">
              {selectedCourse.title}
            </h2>

            <div className="course-modal-price-row">
              <span className="course-price">{selectedCourse.price}</span>
              {selectedCourse.originalPrice?.trim() ? (
                <del className="course-original-price">
                  {selectedCourse.originalPrice}
                </del>
              ) : null}
              <span className="course-modal-meta">
                {selectedCourse.duration} · {selectedCourse.lessonsCount}
              </span>
            </div>

            <p className="course-modal-note">
              لإتمام شراء هذه الدورة والحصول على الوصول المباشر، تواصل معنا عبر
              صفحة التواصل وسنرسل لك رابط الدفع وتفاصيل الاشتراك فورًا.
            </p>

            <div className="course-modal-actions">
              <Link href="/contact" className="course-modal-cta">
                <span>التواصل لإتمام الطلب</span>
                <ChevronLeftIcon className="icon-sm" />
              </Link>
              <button
                type="button"
                className="course-modal-secondary"
                onClick={() => setSelectedCourse(null)}
              >
                إغلاق
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
