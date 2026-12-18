import { navLinks, site } from "@/lib/site";
import { EmailLink } from "@/components/sections/EmailLink";

export function Footer() {
  return (
    <footer className="mt-[18vh] overflow-hidden bg-foot px-[5vw] pt-[9vh] text-white">
      <div className="grid gap-[3vw] md:grid-cols-[1.3fr_1.2fr_1fr]">
        <h2 className="max-w-[9em] text-[clamp(2.25rem,3.4vw,4.1rem)] font-semibold leading-[.98] tracking-[-.04em]">
          Creative by nature. Developer by design.
        </h2>
        <div>
          <h4 className="mb-3.5 text-[clamp(1rem,1.3vw,1.5rem)] font-medium">
            /Quick links
          </h4>
          <div className="flex max-w-75 flex-wrap gap-1.5">
            {navLinks.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="rounded-md bg-[#e8e8e6] px-2.75 py-1.75 text-[13px] font-medium text-[#111] transition hover:-translate-y-0.75 hover:bg-white"
              >
                {l.label}
              </a>
            ))}
          </div>
        </div>
        <div>
          <h4 className="mb-3.5 text-[clamp(1rem,1.3vw,1.5rem)] font-medium">
            /Contact
          </h4>
          <EmailLink isFooter email={site.email} />
        </div>
      </div>
      <div
        aria-hidden
        className="mt-[8vh] translate-y-[12%] select-none whitespace-nowrap text-center text-[11.8vw] font-extrabold uppercase leading-[.8] tracking-tighter text-[#242424]"
      >
        {site.name}
      </div>
    </footer>
  );
}
