"use client";
import { useInView } from "@/hooks/useInView";

/** Text whose words un-blur one after another when scrolled into view. */
export function BlurText({ text, className = "" }: { text: string; className?: string }) {
  const [ref, shown] = useInView<HTMLParagraphElement>();
  return (
    <p ref={ref} className={className}>
      {text.split(" ").map((w, i) => (
        <span
          key={i}
          style={{ transitionDelay: `${i * 35}ms` }}
          className={`inline-block transition-all duration-700 ${shown ? "opacity-100 blur-0" : "opacity-0 blur-[6px]"}`}
        >
          {w}&nbsp;
        </span>
      ))}
    </p>
  );
}
