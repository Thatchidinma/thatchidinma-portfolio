import { ArrowLink } from "@/components/ui/ArrowLink";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { bio } from "@/lib/content";
import { site } from "@/lib/site";

export function Bio() {
  return (
    <section
      id="bio"
      className="grid min-h-screen gap-[3vw] px-[5vw] pb-[12vh] pt-[30vh] md:grid-cols-[1fr_1.15fr_1fr]"
    >
      <Reveal blur className="flex flex-col justify-between max-md:gap-6">
        <SectionHeading className="font-medium!">Hi! 👋🏿</SectionHeading>
        <p className="md:max-w-[13em] text-[clamp(1rem,1.35vw,1.6rem)] font-semibold leading-[1.2] tracking-[-.02em]">
          {bio.intro}
        </p>
      </Reveal>
      {/* Invisible anchor the flying portrait lands on */}
      <div
        id="bio-portrait-slot"
        aria-hidden
        className="invisible aspect-[.88] w-full"
      />
      <Reveal
        blur
        className="self-end text-[clamp(.8rem,1.05vw,1.2rem)] leading-[1.35] md:pb-[8vh]"
      >
        {bio.paragraphs.map((p) => (
          <p key={p} className="mb-4 md:max-w-[22em]">
            {p}
          </p>
        ))}
        <ArrowLink href={site.resume}>Resume</ArrowLink>
      </Reveal>
    </section>
  );
}
