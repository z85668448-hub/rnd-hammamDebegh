import Image from "next/image";
import Link from "next/link";
import type { FreeResource, ResourcesStoreConfig } from "@/data/resources";
import { ArrowUpLeftIcon, DownloadIcon } from "./icons";

type ResourcesCatalogProps = {
  resources: FreeResource[];
  config: ResourcesStoreConfig;
};

export function ResourcesCatalog({
  resources,
  config,
}: ResourcesCatalogProps) {
  if (resources.length === 0) {
    return (
      <div className="empty-state">
        <p>سيتم إضافة الموارد المجانية قريبًا.</p>
        <Link href="/" className="empty-back-link">
          العودة إلى الرئيسية
        </Link>
      </div>
    );
  }

  return (
    <section className="products-stack" aria-label="قائمة الموارد المجانية">
      {resources.map((resource) => {
        const downloadUrl = resource.downloadUrl.trim();
        const isAvailable = resource.available !== false && downloadUrl.length > 0;
        const isLocalFile = downloadUrl.startsWith("/");
        const isWebsite = resource.actionType === "website";
        const imageSrc = resource.imageUrl?.trim() ?? "";

        return (
          <article
            key={resource.id}
            className={`product-card${resource.featured ? " is-featured" : ""}${
              !isAvailable ? " is-coming-soon" : ""
            }`}
          >
            {imageSrc ? (
              isAvailable ? (
                <a
                  href={downloadUrl}
                  className="product-cover-link"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={resource.title}
                >
                  <Image
                    src={imageSrc}
                    alt={resource.title}
                    width={787}
                    height={604}
                    className="product-cover"
                    sizes="(max-width: 500px) 100vw, 428px"
                    priority={resource.featured}
                  />
                </a>
              ) : (
                <div className="product-cover-wrap">
                  <Image
                    src={imageSrc}
                    alt={resource.title}
                    width={787}
                    height={604}
                    className="product-cover"
                    sizes="(max-width: 500px) 100vw, 428px"
                    priority={resource.featured}
                  />
                </div>
              )
            ) : null}

            <div className="product-top">
              <span className="course-level">{resource.category}</span>
              <span className="product-format" dir="auto">
                {resource.format}
              </span>
              {resource.badge ? (
                <span className="card-badge">{resource.badge}</span>
              ) : null}
            </div>

            <h2 className="product-title" dir="auto">
              {resource.title}
            </h2>
            <p className="product-description">{resource.description}</p>

            <div className="product-footer">
              <div className="course-price-group">
                <span className="resource-free-tag">مجاني</span>
              </div>

              {!isAvailable ? (
                <span
                  className="course-buy-btn is-disabled"
                  aria-disabled="true"
                >
                  قريبًا
                </span>
              ) : isWebsite ? (
                <div className="resource-actions">
                  <a
                    href={downloadUrl}
                    className="course-buy-btn product-buy-btn"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <span>
                      {resource.actionLabel?.trim() || config.visitButtonLabel}
                    </span>
                    <ArrowUpLeftIcon className="icon-sm" />
                  </a>
                </div>
              ) : (
                <div className="resource-actions">
                  <a
                    href={downloadUrl}
                    className="resource-preview-btn"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <span>{config.previewButtonLabel}</span>
                    <ArrowUpLeftIcon className="icon-xs" />
                  </a>
                  <a
                    href={downloadUrl}
                    className="course-buy-btn product-buy-btn"
                    download={
                      isLocalFile
                        ? resource.downloadFileName || true
                        : undefined
                    }
                    target={isLocalFile ? undefined : "_blank"}
                    rel={isLocalFile ? undefined : "noopener noreferrer"}
                  >
                    <span>{config.downloadButtonLabel}</span>
                    <DownloadIcon className="icon-sm" />
                  </a>
                </div>
              )}
            </div>
          </article>
        );
      })}
    </section>
  );
}
