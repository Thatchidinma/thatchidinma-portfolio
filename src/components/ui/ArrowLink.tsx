import type { ReactNode } from "react";

type Props = { href: string; children: ReactNode; className?: string };

export function ArrowLink({ href, children, className = "" }: Props) {
  const external = !href.startsWith("#");
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className={`group inline-flex items-center gap-2.5 ${className}`}
    >
      {children}
      <span className="grid size-6 place-items-center rounded-md border border-fg text-xs transition group-hover:rotate-45 group-hover:bg-fg group-hover:text-bg">
        ↗
      </span>
    </a>
  );
}
