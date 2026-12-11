"use client";

import { useId, useState } from "react";
import { buildWhatsAppOrderUrl, orderConfig } from "@/data/order";
import { SocialIcon } from "./icons";

type ProjectOrderFormProps = {
  onSubmitted?: () => void;
  onCancel?: () => void;
};

export function ProjectOrderForm({
  onSubmitted,
  onCancel,
}: ProjectOrderFormProps) {
  const formId = useId();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [projectDescription, setProjectDescription] = useState("");
  const [error, setError] = useState("");

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedDescription = projectDescription.trim();

    if (!trimmedName) {
      setError("يرجى إدخال اسمك.");
      return;
    }

    if (!trimmedEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setError("يرجى إدخال بريد إلكتروني صحيح.");
      return;
    }

    if (!trimmedDescription) {
      setError("يرجى كتابة وصف مختصر لمشروعك.");
      return;
    }

    setError("");

    const whatsappUrl = buildWhatsAppOrderUrl({
      name: trimmedName,
      email: trimmedEmail,
      projectDescription: trimmedDescription,
    });

    const popup = window.open(whatsappUrl, "_blank", "noopener,noreferrer");
    if (!popup) {
      window.location.href = whatsappUrl;
    }

    onSubmitted?.();
  }

  return (
    <form className="order-form" onSubmit={handleSubmit} noValidate>
      <div className="order-field">
        <label htmlFor={`${formId}-name`} className="order-label">
          الاسم <span className="order-required">*</span>
        </label>
        <input
          id={`${formId}-name`}
          name="name"
          type="text"
          autoComplete="name"
          required
          className="order-input"
          placeholder="اكتب اسمك الكامل"
          value={name}
          onChange={(event) => {
            setName(event.target.value);
            if (error) setError("");
          }}
        />
      </div>

      <div className="order-field">
        <label htmlFor={`${formId}-email`} className="order-label">
          البريد الإلكتروني <span className="order-required">*</span>
        </label>
        <input
          id={`${formId}-email`}
          name="email"
          type="email"
          dir="ltr"
          autoComplete="email"
          required
          className="order-input order-input-ltr"
          placeholder="example@email.com"
          value={email}
          onChange={(event) => {
            setEmail(event.target.value);
            if (error) setError("");
          }}
        />
      </div>

      <div className="order-field">
        <label htmlFor={`${formId}-description`} className="order-label">
          وصف المشروع <span className="order-required">*</span>
        </label>
        <textarea
          id={`${formId}-description`}
          name="projectDescription"
          rows={4}
          required
          className="order-textarea"
          placeholder="اشرح فكرة موقعك أو متجرك، الصفحات المطلوبة، أو أي تفاصيل مهمة..."
          value={projectDescription}
          onChange={(event) => {
            setProjectDescription(event.target.value);
            if (error) setError("");
          }}
        />
      </div>

      {error ? (
        <p className="order-error" role="alert">
          {error}
        </p>
      ) : null}

      <div className="order-form-actions">
        <button type="submit" className="order-submit-btn">
          <SocialIcon platform="whatsapp" className="icon-sm" />
          <span>{orderConfig.submitLabel}</span>
        </button>

        {onCancel ? (
          <button
            type="button"
            className="course-modal-secondary"
            onClick={onCancel}
          >
            إلغاء
          </button>
        ) : null}
      </div>
    </form>
  );
}
