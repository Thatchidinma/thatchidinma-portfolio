import { BlurText } from "@/components/ui/BlurText";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { site, socials } from "@/lib/site";
import { EmailLink } from "@/components/sections/EmailLink";

export function Contact() {
  return (
    <section
      id="contact"
      className="grid gap-[6vw] px-[5vw] pt-[18vh] md:grid-cols-[1.1fr_1fr] md:items-start"
    >
      <Reveal>
        <SectionHeading>Let’s talk.</SectionHeading>
        <BlurText
          className="mb-7 mt-4.5 max-w-[30em] text-[15px]"
          text="Have a project, an idea, or something that needs automating? Send me an email or find me on the links below."
        />
        <div className="flex gap-2">
          {socials.map((s) => (
            <a
              key={s.label}
              href={s.href}
              aria-label={s.label}
              target="_blank"
              rel="noopener noreferrer"
              className="grid size-8.5 place-items-center rounded-lg bg-[#111] dark:bg-[#dcdad5] text-[13px] font-semibold dark:text-[#111] text-white  transition hover:-translate-y-0.75 dark:hover:bg-[#111] hover:bg-[#dcdad5] dark:hover:text-white hover:text-[#111]"
            >
              <s.glyph />
            </a>
          ))}
        </div>
      </Reveal>
      <Reveal className="md:self-end">
        <small className="mb-2.5 block text-sm text-mut">/Email</small>
        <EmailLink email={site.email} />
      </Reveal>
    </section>
  );
}
