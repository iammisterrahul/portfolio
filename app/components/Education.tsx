import { education } from "../data/resume";
import Reveal from "./ui/Reveal";
import Section from "./ui/Section";
import { GraduationCapIcon } from "./ui/Icons";

export default function Education() {
  return (
    <Section id="education" index="05" eyebrow="Background" title="Education">
      <div className="space-y-4">
        {education.map((edu, i) => (
          <Reveal key={edu.degree} delay={i * 100} as="article" variant={i % 2 ? "right" : "left"}>
            <div className="spotlight gradient-border glass group flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-border-soft p-5 transition-transform duration-300 hover:-translate-y-1 sm:p-6">
              <div className="flex min-w-0 items-center gap-4">
                <span className="icon-pop grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-accent-1/20 to-accent-3/20 text-accent-ink">
                  <GraduationCapIcon width={22} height={22} />
                </span>
                <div className="min-w-0">
                  <h3 className="font-semibold">{edu.degree}</h3>
                  <p className="text-sm text-muted">{edu.school}</p>
                </div>
              </div>
              <span className="rounded-full border border-border-soft bg-card px-3 py-1 font-mono text-xs text-muted">
                {edu.period}
              </span>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
