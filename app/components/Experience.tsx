import type { CSSProperties } from "react";
import { earlierCareer, experience } from "../data/resume";
import Reveal from "./ui/Reveal";
import Section from "./ui/Section";

export default function Experience() {
  return (
    <Section
      id="experience"
      index="03"
      eyebrow="Career"
      title="Professional experience"
      description="5+ years shipping frontend-heavy full-stack work across startups and product teams, after 5 years in operations."
    >
      <div className="relative">
        {/* Track + a fill that follows the reader's scroll position
            (CSS scroll timeline; drawn in full where unsupported). */}
        <div
          aria-hidden
          className="absolute left-[7px] top-2 h-[calc(100%-0.5rem)] w-px bg-border-soft sm:left-[9px]"
        >
          <div className="timeline-fill h-full w-full bg-gradient-to-b from-accent-1 via-accent-2 to-accent-3" />
        </div>

        <div className="space-y-6 sm:space-y-8">
          {experience.map((job, i) => (
            <Reveal
              key={`${job.company}-${job.period}`}
              delay={60}
              as="article"
              variant="left"
            >
              <div className="relative pl-7 sm:pl-12">
                {/* Node */}
                <span className="timeline-node absolute left-0 top-1.5 grid h-4 w-4 place-items-center rounded-full bg-background ring-2 ring-accent-2 sm:h-[18px] sm:w-[18px]">
                  <span className="h-1.5 w-1.5 rounded-full bg-accent-2" />
                </span>

                <div className="spotlight gradient-border glass rounded-2xl border border-border-soft p-5 transition-transform duration-300 hover:-translate-y-1 sm:p-6">
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div className="min-w-0">
                      <h3 className="text-lg font-semibold">{job.role}</h3>
                      <p className="text-accent-ink">
                        {job.company}
                        {job.mode && (
                          <span className="text-muted"> · {job.mode}</span>
                        )}
                      </p>
                    </div>
                    <span className="rounded-full border border-border-soft bg-card px-3 py-1 font-mono text-xs text-muted">
                      {job.period}
                    </span>
                  </div>

                  <ul className="mt-4 space-y-2">
                    {job.points.map((point, j) => (
                      <li
                        key={point}
                        className="pop flex gap-2.5 text-sm text-muted"
                        style={{ "--i": j } as CSSProperties}
                      >
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gradient-to-r from-accent-1 to-accent-3" />
                        <span className="leading-relaxed">{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>

      {earlierCareer.length > 0 && (
        <Reveal delay={60} className="mt-10">
          <div className="rounded-2xl border border-dashed border-border-soft p-5 sm:p-6">
            <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-accent-ink">
              Earlier career · Operations
            </h3>
            <div className="mt-4 grid gap-5 sm:grid-cols-2">
              {earlierCareer.map((job) => (
                <div key={`${job.company}-${job.period}`} className="min-w-0">
                  <div className="flex flex-wrap items-baseline justify-between gap-x-3">
                    <p className="font-semibold">{job.role}</p>
                    <span className="font-mono text-xs text-muted">{job.period}</span>
                  </div>
                  <p className="text-sm text-accent-ink">
                    {job.company}
                    {job.mode && <span className="text-muted"> · {job.mode}</span>}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {job.points.join(" ")}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      )}
    </Section>
  );
}
