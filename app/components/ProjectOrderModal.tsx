"use client";

import { useEffect } from "react";
import { orderConfig } from "@/data/order";
import { CloseIcon } from "./icons";
import { ProjectOrderForm } from "./ProjectOrderForm";

type ProjectOrderModalProps = {
  isOpen: boolean;
  onClose: () => void;
};

export function ProjectOrderModal({ isOpen, onClose }: ProjectOrderModalProps) {
  useEffect(() => {
    if (!isOpen) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        onClose();
      }
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) {
    return null;
  }

  return (
    <div className="course-modal-backdrop" onClick={onClose}>
      <div
        className="course-modal order-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-order-modal-title"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="course-modal-header">
          <h2 id="project-order-modal-title" className="order-modal-title">
            {orderConfig.title}
          </h2>
          <button
            type="button"
            className="course-modal-close"
            onClick={onClose}
            aria-label="إغلاق"
          >
            <CloseIcon className="icon-sm" />
          </button>
        </div>

        <p className="order-modal-subtitle">{orderConfig.subtitle}</p>

        <ProjectOrderForm onSubmitted={onClose} onCancel={onClose} />
      </div>
    </div>
  );
}
