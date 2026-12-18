"use client";

import { useState } from "react";

export function EmailLink({
  email,
  isFooter,
}: {
  email: string;
  isFooter?: boolean;
}) {
  const [copied, setCopied] = useState(false);

  async function handleClick() {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // The mailto link remains usable when clipboard access is unavailable.
    }
  }

  return (
    <span className="relative inline-block">
      <a
        href={`mailto:${email}`}
        onClick={handleClick}
        className={`border-b-2 border-fg ${isFooter ? "text-[13px]" : "text-[clamp(1.4rem,2.8vw,3.25rem)]"} font-medium tracking-[-.03em] transition hover:opacity-50`}
      >
        {email}
      </a>
      <span
        role="status"
        aria-live="polite"
        className={`pointer-events-none absolute left-0 top-full mt-2 rounded-md  ${isFooter ? "bg-white text-[#111]" : "bg-fg text-bg"} px-2.5 py-1 text-xs font-medium  shadow transition-all duration-200 ${
          copied ? "translate-y-0 opacity-100" : "-translate-y-1 opacity-0"
        }`}
      >
        Email copied
      </span>
    </span>
  );
}
