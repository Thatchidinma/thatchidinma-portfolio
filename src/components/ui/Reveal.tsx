"use client";
import type { ReactNode } from "react";
import { useInView } from "@/hooks/useInView";

type Props = { children: ReactNode; className?: string; delay?: number; blur?: boolean };

/** Fades/slides children in once they enter the viewport. `data-reveal` lets SmoothAnchors correct for the pending offset. */
export function Reveal({ children, className = "", delay = 0, blur = false }: Props) {
  const [ref, shown] = useInView<HTMLDivElement>();
  const hidden = `opacity-0 translate-y-10 ${blur ? "blur-[8px]" : ""}`;
  return (
    <div
      ref={ref}
      data-reveal={shown ? "in" : "out"}
      style={{ transitionDelay: `${delay}ms` }}
      className={`transition-[opacity,transform,filter] duration-[900ms] ease-out motion-reduce:transition-none ${shown ? "opacity-100 translate-y-0 blur-0" : hidden} ${className}`}
    >
      {children}
    </div>
  );
}
