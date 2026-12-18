"use client";
import Image from "next/image";
import { useCallback, useRef } from "react";
import { useScrollFrame } from "@/hooks/useScrollFrame";
import { clamp, ease, lerp } from "@/lib/math";

/**
 * One portrait card that travels from the hero slot to the bio slot while flipping
 * (black & white front -> colour back). Position, size and rotation are driven by scroll.
 */
export function FlipPortrait({ src, alt }: { src: string; alt: string }) {
  const wrap = useRef<HTMLDivElement>(null);
  const card = useRef<HTMLDivElement>(null);

  const update = useCallback((y: number, vh: number) => {
    const a = document.getElementById("hero-portrait-slot")?.getBoundingClientRect();
    const b = document.getElementById("bio-portrait-slot")?.getBoundingClientRect();
    const w = wrap.current, c = card.current;
    if (!a || !b || !w || !c) return;
    const p = clamp(y / (vh * 1.1));
    const e = ease(p);
    const m = ease(clamp(p / 0.8)); // travel finishes slightly before the flip does
    w.style.width = `${lerp(a.width, b.width, m)}px`;
    w.style.height = `${lerp(a.height, b.height, m)}px`;
    w.style.transform = `translate3d(${lerp(a.left, b.left, m)}px,${lerp(a.top, b.top, m) + y}px,0)`;
    c.style.transform = `perspective(1300px) rotateY(${-10 + 190 * e}deg) rotateZ(${Math.sin(Math.PI * e) * -5}deg)`;
  }, []);
  useScrollFrame(update);

  const face = "rounded-xl object-cover [backface-visibility:hidden]";
  return (
    <div ref={wrap} className="pointer-events-none absolute left-0 top-0 z-[6] will-change-transform">
      <div ref={card} className="relative size-full [transform-style:preserve-3d]">
        <Image src={src} alt={`${alt}, front`} fill priority sizes="30vw" className={`${face} shadow-2xl grayscale contrast-[1.15] brightness-90`} />
        <Image src={src} alt={`${alt}, back`} fill sizes="30vw" className={`${face} [transform:rotateY(180deg)]`} />
      </div>
    </div>
  );
}
