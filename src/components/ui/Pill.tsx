import type { ReactNode } from "react";

export function Pill({ children }: { children: ReactNode }) {
  return <span className="rounded-full border border-line px-3 py-[5px] text-[13px]">{children}</span>;
}
