"use client";
import { useCallback, useMemo, useRef, useState } from "react";
import { useScrollFrame } from "@/hooks/useScrollFrame";
import { clamp } from "@/lib/math";
import { statement } from "@/lib/content";
import LogosAnimate from "../ui/LogosAnimate";

/** Pinned statement whose words light up as you scroll through the section. */
export function Statement() {
  const words = useMemo(() => statement.split(" "), []);
  const section = useRef<HTMLElement>(null);
  const [lit, setLit] = useState(0);

  const update = useCallback(
    (_y: number, vh: number) => {
      const s = section.current;
      if (!s) return;
      const r = s.getBoundingClientRect();
      const p = clamp(-r.top / (r.height - vh));
      setLit(Math.round(p * 1.15 * words.length));
    },
    [words.length],
  );
  useScrollFrame(update);

  return (
    <section ref={section} className="h-[260vh] relative">
      <div className="sticky top-0 grid h-screen place-items-center px-[8vw] text-center text-[clamp(1.6rem,3.1vw,3.75rem)] font-medium leading-[1.15] tracking-[-.035em]">
        <p className="max-w-[20em]">
          {words.map((w, i) => (
            <span
              key={i}
              className={`transition-colors duration-300 ${i < lit ? "text-fg" : "text-dim"}`}
            >
              {w}{" "}
            </span>
          ))}
        </p>
        <LogosAnimate />
      </div>
    </section>
  );
}
