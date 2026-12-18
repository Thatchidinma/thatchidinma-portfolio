
"use client";
import { useEffect, useRef, useState } from "react";
import { navLinks, site } from "@/lib/site";

export function Navbar() {
  const [open, setOpen] = useState(false);
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const close = (): void => setOpen(false);

    const handleClickOutside = (e: MouseEvent): void => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        close();
      }
    };

    const handleKeyDown = (e: KeyboardEvent): void => {
      if (e.key === "Escape") close();
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  return (
    <nav
      ref={navRef}
      className="fixed left-1/2 top-[calc(1.25rem+env(safe-area-inset-top))] z-30 flex w-[min(400px,90vw)] -translate-x-1/2 items-center justify-between rounded-xl bg-[#111] py-2 pl-4 pr-2 font-semibold text-white"
    >
      <a href="#top">{site.name}</a>

      <button
        type="button"
        aria-label="Menu"
        aria-expanded={open}
        onClick={() => setOpen((prev) => !prev)}
        className="flex h-7 w-9.5 items-center justify-center gap-0.75 rounded-[7px] bg-white transition hover:scale-110"
      >
        {[0, 1, 2].map((i) => (
          <i
            key={i}
            className="block size-1 rounded-full bg-[#111]"
          />
        ))}
      </button>

      <div
        className={`absolute inset-x-0 top-[calc(100%+8px)] grid gap-0.5 rounded-xl bg-[#111] p-2.5 transition ${
          open
            ? "translate-y-0 opacity-100"
            : "pointer-events-none -translate-y-2 opacity-0"
        }`}
      >
        {navLinks.map((l) => (
          <a
            key={l.href}
            href={l.href}
            onClick={() => setOpen(false)}
            className="rounded-lg px-3 py-2.5 font-medium hover:bg-[#2a2a2a]"
          >
            {l.label}
          </a>
        ))}
      </div>
    </nav>
  );
}
