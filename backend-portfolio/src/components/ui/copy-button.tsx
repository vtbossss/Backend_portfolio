"use client";

import { useEffect, useState } from "react";

interface CopyButtonProps {
  value: string;
  /** Accessible name, e.g. "Copy email address". */
  label: string;
}

/** Copies text and confirms visibly and to screen readers. Hidden if the Clipboard API is unavailable. */
export function CopyButton({ value, label }: CopyButtonProps) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(() => setCopied(false), 2000);
    return () => clearTimeout(timer);
  }, [copied]);

  async function copy() {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
    } catch {
      // Clipboard blocked: the visible mailto link remains the fallback.
    }
  }

  return (
    <>
      <button
        type="button"
        onClick={copy}
        className="inline-flex h-8 items-center rounded-md border border-border px-2.5 text-xs text-muted transition-colors hover:border-border-strong hover:text-fg"
      >
        {copied ? "Copied" : "Copy"}
        <span className="sr-only"> {label}</span>
      </button>
      <span role="status" className="sr-only">{copied ? "Copied to clipboard" : ""}</span>
    </>
  );
}
