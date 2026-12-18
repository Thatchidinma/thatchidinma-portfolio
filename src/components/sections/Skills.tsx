import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { skills, type Skill } from "@/lib/content";

function SkillTile({ skill, dashed }: { skill: Skill; dashed?: boolean }) {
  const Icon = skill.icon;

  return (
    <div
      className={`group flex h-full flex-col items-center justify-center gap-2 rounded-xl border ${dashed ? "border-dashed" : ""} border-line px-1.5 py-3 text-center text-xs font-medium tracking-[-.02em] wrap-anywhere transition hover:-translate-y-1.25 hover:bg-fg hover:text-bg sm:flex-row sm:justify-start sm:gap-3 sm:rounded-[14px] sm:p-3 sm:text-left sm:text-[clamp(.95rem,1.2vw,1.25rem)]`}
    >
      <i className="grid size-9 flex-none place-items-center rounded-[10px] bg-fg text-xs font-extrabold not-italic text-bg transition group-hover:bg-bg group-hover:text-fg sm:size-10.5 sm:text-[13px]">
        {Icon ? (
          <Icon
            className="text-fg group-hover:text-bg"
            style={{ color: "currentColor" }}
          />
        ) : (
          skill.badge
        )}
      </i>
      <span>{skill.name}</span>
    </div>
  );
}

function SkillGroup({
  title,
  items,
  dashed,
}: {
  title: string;
  items: Skill[];
  dashed?: boolean;
}) {
  return (
    <>
      <Reveal>
        <h3 className="mb-4 mt-[5vh] text-[clamp(1.1rem,1.5vw,1.75rem)] font-medium tracking-[-.02em] text-mut">
          {title}
        </h3>
      </Reveal>
      <div className="grid grid-cols-3 gap-2 sm:grid-cols-[repeat(auto-fill,minmax(200px,1fr))] sm:gap-3">
        {items.map((s) => (
          <Reveal key={s.name}>
            <SkillTile skill={s} dashed={dashed} />
          </Reveal>
        ))}
      </div>
    </>
  );
}

export function Skills() {
  return (
    <section id="skills" className="px-[5vw] pt-[18vh]">
      <Reveal>
        <SectionHeading>Skill and Tools</SectionHeading>
      </Reveal>
      <SkillGroup title="In the Bag" items={skills.inTheBag} />
      <SkillGroup title="Currently exploring" items={skills.exploring} dashed />
    </section>
  );
}
