import type { CSSProperties } from "react";
import { marqueeSkills, skills } from "../data/resume";
import Badge from "./ui/Badge";
import Reveal from "./ui/Reveal";
import Section from "./ui/Section";

export default function Skills() {
  return (
    <Section
      id="skills"
      index="02"
      eyebrow="Toolbox"
      title="Skills & technologies"
      description="The stack I reach for to design, build and ship modern web products."
    >
      <div className="grid gap-4 md:grid-cols-2">
        {skills.map((group, i) => (
          <Reveal key={group.category} delay={i * 80} as="article">
            <div className="spotlight gradient-border glass h-full rounded-2xl border border-border-soft p-6 transition-transform duration-300 hover:-translate-y-1">
              <h3 className="mb-4 flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-accent-ink">
                <span className="h-px w-6 bg-gradient-to-r from-accent-1 to-accent-3" />
                {group.category}
              </h3>
              <div className="flex flex-wrap gap-2">
                {group.items.map((item, j) => (
                  <Badge
                    key={item}
                    className="pop hover:-translate-y-0.5"
                    style={{ "--i": j } as CSSProperties}
                  >
                    {item}
                  </Badge>
                ))}
              </div>
            </div>
          </Reveal>
        ))}
      </div>

      {/* Infinite marquee — two rows drifting in opposite directions.
          Decorative duplicate of the lists above, so hidden from AT. */}
      <div
        aria-hidden
        className="marquee-pause relative mt-10 space-y-3 overflow-hidden [mask-image:linear-gradient(to_right,transparent,#000_12%,#000_88%,transparent)]"
      >
        {[
          { items: marqueeSkills, cls: "animate-marquee" },
          { items: [...marqueeSkills].reverse(), cls: "animate-marquee-reverse" },
        ].map((row, r) => (
          <div key={r} className={`${row.cls} flex w-max gap-3`}>
            {[...row.items, ...row.items].map((skill, i) => (
              <span
                key={`${skill}-${i}`}
                className="whitespace-nowrap rounded-full border border-border-soft bg-card px-4 py-2 text-sm text-muted transition-colors hover:border-accent-1 hover:text-foreground"
              >
                {skill}
              </span>
            ))}
          </div>
        ))}
      </div>
    </Section>
  );
}
