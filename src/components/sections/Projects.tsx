import { ArrowLink } from "@/components/ui/ArrowLink";
import { Pill } from "@/components/ui/Pill";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { projects, type Project } from "@/lib/content";
import Image from "next/image";
// import { site } from "@/lib/site";

function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="group flex flex-col items-start gap-3">
      <div
        style={{ background: project.gradient }}
        className="relative grid aspect-video w-full place-items-center overflow-hidden rounded-[14px] text-white transition-transform duration-600 group-hover:scale-[.98]"
      >
        <em className="absolute left-4 top-4 rounded-full border border-white/40 bg-black px-3 py-1.25 text-[13px] not-italic">
          {project.label}
        </em>
        {project.img ? (
          <Image src={project.img} alt={`${project.title}-image`} className="w-full h-full" />
        ) : (
          <span className="text-[clamp(2.5rem,6vw,6.9rem)] font-extrabold tracking-tighter lg:text-[clamp(2.5rem,4.5vw,5.25rem)]">
            {project.title}
          </span>
        )}
      </div>
      <h3 className="text-[clamp(1.25rem,1.7vw,2rem)] font-medium tracking-[-.03em]">
        {project.title}
      </h3>
      <p className="max-w-[34em] text-[15px] leading-[1.4] text-mut">
        {project.description}
      </p>
      {project.stack.length > 0 && (
        <div className="flex flex-wrap gap-1.5">
          {project.stack.map((s) => (
            <Pill key={s}>{s}</Pill>
          ))}
        </div>
      )}
      {project.href && <ArrowLink href={project.href}>View Live</ArrowLink>}
    </article>
  );
}

export function Projects() {
  return (
    <section id="work" className="px-[5vw] pt-[18vh]">
      <Reveal className="mb-[5vh] flex items-end justify-between gap-4">
        <SectionHeading>
          Featured
          <br />
          Projects
        </SectionHeading>
        {/* <ArrowLink href={site.projectsUrl}>View More</ArrowLink> */}
      </Reveal>
      <div className="grid gap-x-[2vw] gap-y-10 md:grid-cols-2">
        {projects.map((p, i) => (
          <Reveal key={p.title} delay={(i % 4) * 90}>
            <ProjectCard project={p} />
          </Reveal>
        ))}
      </div>
    </section>
  );
}
