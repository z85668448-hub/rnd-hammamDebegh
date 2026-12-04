"use client";

import { useState } from "react";
import { CheckIcon, ShareIcon } from "./icons";

function fallbackCopyText(text: string): boolean {
  try {
    const textarea = document.createElement("textarea");
    textarea.value = text;
    textarea.setAttribute("readonly", "");
    textarea.style.position = "fixed";
    textarea.style.top = "-9999px";
    textarea.style.opacity = "0";
    document.body.appendChild(textarea);
    textarea.focus();
    textarea.select();
    const ok = document.execCommand("copy");
    document.body.removeChild(textarea);
    return ok;
  } catch {
    return false;
  }
}

export function ShareButton({ title }: { title: string }) {
  const [copied, setCopied] = useState(false);

  function showCopiedFeedback() {
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  }

  async function handleShare() {
    const url = window.location.href;

    if (typeof navigator !== "undefined" && typeof navigator.share === "function") {
      try {
        await navigator.share({ title, url });
        return;
      } catch (err) {
        if (err instanceof Error && err.name === "AbortError") {
          return;
        }
      }
    }

    if (
      typeof navigator !== "undefined" &&
      navigator.clipboard &&
      typeof navigator.clipboard.writeText === "function"
    ) {
      try {
        await navigator.clipboard.writeText(url);
        showCopiedFeedback();
        return;
      } catch {
        // Fallback for restricted in-app browsers such as TikTok WebView
      }
    }

    if (fallbackCopyText(url)) {
      showCopiedFeedback();
    }
  }

  return (
    <button
      type="button"
      className={`share-button${copied ? " is-copied" : ""}`}
      onClick={handleShare}
      aria-label={copied ? "تم نسخ رابط الصفحة" : "مشاركة الصفحة"}
    >
      {copied ? (
        <>
          <CheckIcon className="icon-sm" />
          <span>تم النسخ</span>
        </>
      ) : (
        <>
          <ShareIcon className="icon-sm" />
          <span>مشاركة</span>
        </>
      )}
    </button>
  );
}
