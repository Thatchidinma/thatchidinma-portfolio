"use client";
import { useEffect } from "react";

/**
 * Hash links scroll so the target section's heading sits just below the nav,
 * ignoring each section's large top padding and any pending reveal offset.
 */
export function SmoothAnchors() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest<HTMLAnchorElement>('a[href^="#"]');
      if (!a) return;
      const id = a.getAttribute("href")!.slice(1);
      const section = id === "top" ? null : document.getElementById(id);
      if (id !== "top" && !section) return;
      e.preventDefault();
      let y = 0;
      if (section) {
        const h = section.querySelector("h2") ?? section;
        const pending = h.closest('[data-reveal="out"]') ? 40 : 0;
        y = h.getBoundingClientRect().top + window.scrollY - pending - 110;
      }
      window.scrollTo({ top: Math.max(0, y), behavior: "smooth" });
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);
  return null;
}
