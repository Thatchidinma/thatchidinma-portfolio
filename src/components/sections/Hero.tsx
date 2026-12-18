"use client";
import { useCallback, useRef, type CSSProperties } from "react";
import { useScrollFrame } from "@/hooks/useScrollFrame";
import { socials } from "@/lib/site";
import ArrowDownIcon from "../icons/ArrowDownIcon";

const LINES = ["Frontend", "ENGINEER"];

function HeroTitle() {
  let i = 0;
  return (
    <h1
      aria-label="Frontend Engineer"
      className="text-center text-[clamp(2.9rem,9.4vw,11.9rem)] font-extrabold uppercase leading-[.93] tracking-[-.035em]"
    >
      {LINES.map((word) => (
        <span
          key={word}
          aria-hidden
          className="block overflow-hidden pb-[.04em]"
        >
          {word.split("").map((ch, k) => (
            <span
              key={k}
              className="hero-letter inline-block"
              style={{ "--i": i++ } as CSSProperties}
            >
              {ch}
            </span>
          ))}
        </span>
      ))}
    </h1>
  );
}

export function Hero() {
  const title = useRef<HTMLDivElement>(null);
  const parallax = useCallback((y: number, vh: number) => {
    if (title.current)
      title.current.style.transform = `translateY(${-Math.min(y, vh) * 0.18}px)`;
  }, []);
  useScrollFrame(parallax);

  return (
    <section
      id="top"
      className="relative grid h-screen min-h-140 place-items-center px-[5vw] pb-[6vh]"
    >
      <div ref={title} className="will-change-transform relative">
        <HeroTitle />
        {/* <a className="flex absolute bottom-12 -right-5" href={"#bio"}> */}
          <ArrowDownIcon className="flex absolute bottom-12 -right-5 text-3xl text-neutral-700 animate-bounce   max-sm:hidden" />
        {/* </a> */}
      </div>
      {/* Invisible anchor the flying portrait starts from */}
      {/* <a className="flex m-auto " href={"#bio"}> */}
        <ArrowDownIcon className="text-3xl text-neutral-700 animate-bounce  m-auto md:hidden" />
      {/* </a> */}
      <div
        id="hero-portrait-slot"
        aria-hidden
        className="invisible absolute bottom-[2.5vh] left-1/2 aspect-[.88] w-[max(13.3vw,110px)] -translate-x-1/2"
      />
      <div className="absolute bottom-[3vh] left-[5vw] text-[clamp(1.75rem,2.7vw,3.4rem)] font-semibold tracking-[-.03em]">
        <div className="flex gap-3">
          {socials.map((s) => (
            <a
              key={s.label}
              href={s.href}
              aria-label={s.label}
              target="_blank"
              rel="noopener noreferrer"
              className="grid size-6 md:size-7 place-items-center rounded-lg bg-[#111] dark:bg-[#dcdad5] text-[13px] font-semibold dark:text-[#111] text-white transition hover:-translate-y-0.75 dark:hover:bg-[#111] hover:bg-[#dcdad5] dark:hover:text-white hover:text-[#111]"
            >
              <s.glyph className="size-5 md:size-6" />
            </a>
          ))}
        </div>
      </div>
      <div className="absolute bottom-[3vh] right-3 md:right-[11vw] text-[clamp(0.8rem,2.7vw,1.75rem)] font-semibold tracking-[-.03em]">
        Ndukuba N Chidinma
      </div>
    </section>
  );
}
