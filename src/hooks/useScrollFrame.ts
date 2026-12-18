"use client";
import { useEffect } from "react";

/** Calls `cb(scrollY, viewportHeight)` once per animation frame while scrolling/resizing. `cb` should be memoised. */
export function useScrollFrame(cb: (y: number, vh: number) => void) {
  useEffect(() => {
    let raf = 0;
    const run = () => { raf = 0; cb(window.scrollY, window.innerHeight); };
    const on = () => { if (!raf) raf = requestAnimationFrame(run); };
    run();
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    window.addEventListener("load", on);
    return () => {
      window.removeEventListener("scroll", on);
      window.removeEventListener("resize", on);
      window.removeEventListener("load", on);
      cancelAnimationFrame(raf);
    };
  }, [cb]);
}
