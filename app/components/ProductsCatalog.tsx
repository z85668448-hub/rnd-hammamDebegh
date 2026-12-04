"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import type { DigitalProduct, ProductsStoreConfig } from "@/data/products";
import { ArrowUpLeftIcon, ChevronLeftIcon, CloseIcon } from "./icons";

type ProductsCatalogProps = {
  products: DigitalProduct[];
  config: ProductsStoreConfig;
};

export function ProductsCatalog({ products, config }: ProductsCatalogProps) {
  const [selectedProduct, setSelectedProduct] = useState<DigitalProduct | null>(
    null
  );

  useEffect(() => {
    if (!selectedProduct) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setSelectedProduct(null);
      }
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedProduct]);

  if (products.length === 0) {
    return (
      <div className="empty-state">
        <p>سيتم إضافة المنتجات الرقمية قريبًا.</p>
        <Link href="/" className="empty-back-link">
          العودة إلى الرئيسية
        </Link>
      </div>
    );
  }

  return (
    <>
      <section className="products-stack" aria-label="قائمة المنتجات الرقمية">
        {products.map((product) => {
          const isAvailable = product.available !== false;
          const checkoutUrl =
            product.buyUrl.trim() || config.fallbackOrderUrl.trim();
          const isDirectProtocol =
            checkoutUrl.startsWith("mailto:") || checkoutUrl.startsWith("tel:");

          const imageSrc = product.imageUrl?.trim() ?? "";
          const priceText = product.price.trim();

          return (
            <article
              key={product.id}
              className={`product-card${product.featured ? " is-featured" : ""}${
                !isAvailable ? " is-coming-soon" : ""
              }`}
            >
              {imageSrc ? (
                checkoutUrl && isAvailable ? (
                  <a
                    href={checkoutUrl}
                    className="product-cover-link"
                    target={isDirectProtocol ? undefined : "_blank"}
                    rel={isDirectProtocol ? undefined : "noopener noreferrer"}
                    aria-label={product.title}
                  >
                    <Image
                      src={imageSrc}
                      alt={product.title}
                      width={1024}
                      height={768}
                      className="product-cover"
                      sizes="(max-width: 500px) 100vw, 428px"
                      priority={product.featured}
                    />
                  </a>
                ) : (
                  <div className="product-cover-wrap">
                    <Image
                      src={imageSrc}
                      alt={product.title}
                      width={1024}
                      height={768}
                      className="product-cover"
                      sizes="(max-width: 500px) 100vw, 428px"
                      priority={product.featured}
                    />
                  </div>
                )
              ) : null}

              <div className="product-top">
                <span className="course-level">{product.category}</span>
                <span className="product-format" dir="auto">
                  {product.format}
                </span>
                {product.badge ? (
                  <span className="card-badge">{product.badge}</span>
                ) : null}
              </div>

              <h2 className="product-title" dir="auto">
                {product.title}
              </h2>
              <p className="product-description">{product.description}</p>

              <div className="product-footer">
                <div className="course-price-group">
                  {priceText ? (
                    <>
                      <span className="product-price">{priceText}</span>
                      {product.originalPrice?.trim() ? (
                        <del className="course-original-price">
                          {product.originalPrice}
                        </del>
                      ) : null}
                    </>
                  ) : (
                    <span className="product-price-hint">متاح عبر Payhip</span>
                  )}
                </div>

                {!isAvailable ? (
                  <span
                    className="course-buy-btn is-disabled"
                    aria-disabled="true"
                  >
                    قريبًا
                  </span>
                ) : checkoutUrl ? (
                  <a
                    href={checkoutUrl}
                    className="course-buy-btn product-buy-btn"
                    target={isDirectProtocol ? undefined : "_blank"}
                    rel={isDirectProtocol ? undefined : "noopener noreferrer"}
                  >
                    <span>{config.buyButtonLabel}</span>
                    <ArrowUpLeftIcon className="icon-sm" />
                  </a>
                ) : (
                  <button
                    type="button"
                    className="course-buy-btn product-buy-btn"
                    onClick={() => setSelectedProduct(product)}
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

      {selectedProduct ? (
        <div
          className="course-modal-backdrop"
          onClick={() => setSelectedProduct(null)}
        >
          <div
            className="course-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="product-modal-title"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="course-modal-header">
              <div className="course-top">
                <span className="course-level">{selectedProduct.category}</span>
                {selectedProduct.badge ? (
                  <span className="card-badge">{selectedProduct.badge}</span>
                ) : null}
              </div>
              <button
                type="button"
                className="course-modal-close"
                onClick={() => setSelectedProduct(null)}
                aria-label="إغلاق"
              >
                <CloseIcon className="icon-sm" />
              </button>
            </div>

            <h2 id="product-modal-title" className="course-modal-title">
              {selectedProduct.title}
            </h2>

            <div className="course-modal-price-row">
              <span className="course-price">{selectedProduct.price}</span>
              {selectedProduct.originalPrice?.trim() ? (
                <del className="course-original-price">
                  {selectedProduct.originalPrice}
                </del>
              ) : null}
              <span className="course-modal-meta" dir="auto">
                {selectedProduct.format}
              </span>
            </div>

            <p className="course-modal-note">
              لشراء هذا المنتج الرقمي والحصول على رابط التحميل المباشر، تواصل
              معنا عبر صفحة التواصل وسنرسل لك تفاصيل الدفع والملفات فورًا.
            </p>

            <div className="course-modal-actions">
              <Link href="/contact" className="course-modal-cta">
                <span>التواصل لإتمام الطلب</span>
                <ChevronLeftIcon className="icon-sm" />
              </Link>
              <button
                type="button"
                className="course-modal-secondary"
                onClick={() => setSelectedProduct(null)}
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
