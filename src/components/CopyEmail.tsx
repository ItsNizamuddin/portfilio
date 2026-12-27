"use client";

import { useState } from "react";

export function CopyEmail({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  };

  return (
    <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-line-strong bg-surface/70 p-1.5 pl-5 backdrop-blur">
      <a href={`mailto:${email}`} className="font-mono text-sm text-fg transition hover:text-accent sm:text-base">
        {email}
      </a>
      <button
        type="button"
        onClick={copy}
        className="h-9 rounded-full bg-fg px-4 text-sm font-medium text-bg transition hover:opacity-90"
        aria-live="polite"
      >
        {copied ? "Copied ✓" : "Copy"}
      </button>
    </div>
  );
}
