import type { ReactNode } from "react";

export function SectionHeading({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <h2 className={`text-[clamp(2.5rem,4.4vw,5.25rem)] font-semibold leading-[.98] tracking-[-.04em] ${className}`}>
      {children}
    </h2>
  );
}
