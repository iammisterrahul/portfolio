import type { CSSProperties, ReactNode } from "react";
import Image from "next/image";
import { projects } from "../data/resume";
import Badge from "./ui/Badge";
import Reveal from "./ui/Reveal";
import Section from "./ui/Section";
import { ArrowIcon } from "./ui/Icons";

/** Pretty domain label from a full URL, e.g. "https://www.x.com/a" -> "x.com". */
function domainOf(url: string) {
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return url;
  }
}

/** Links to the live site when there is one, otherwise a plain card. */
function ProjectCard({
  url,
  className,
  children,
}: {
  url?: string;
  className: string;
  children: ReactNode;
}) {
  return url ? (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
    >
      {children}
    </a>
  ) : (
    <div className={className}>{children}</div>
  );
}

/** Banner washes, cycled per card so the grid feels varied. */
const banners = [
  "from-accent-1/45 via-accent-2/25 to-accent-3/45",
  "from-accent-3/45 via-accent-1/25 to-accent-2/45",
  "from-accent-2/45 via-accent-3/25 to-accent-1/45",
];

export default function Projects() {
  return (
    <Section
      id="projects"
      index="04"
      eyebrow="Selected work"
      title="Projects I've built"
      description="A selection of platforms and products I've designed and engineered — click a card to visit its live site."
    >
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
        {projects.map((project, i) => (
          <Reveal key={project.name} delay={(i % 3) * 100} as="article">
            <ProjectCard
              url={project.url}
              className="tilt spotlight gradient-border glass group flex h-full flex-col overflow-hidden rounded-2xl border border-border-soft"
            >
              {/* Banner: the live site's screenshot when there is one,
                  otherwise an illustrated colour wash. Same 16:10 frame either
                  way so the grid stays even. */}
              <div className="relative flex aspect-[16/10] items-end justify-between overflow-hidden border-b border-border-soft p-4">
                {project.image ? (
                  <>
                    <Image
                      src={project.image}
                      alt={project.imageAlt ?? `${project.name} homepage`}
                      fill
                      sizes="(min-width: 1024px) 24rem, (min-width: 640px) 45vw, 92vw"
                      className="object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                    />
                    <div
                      aria-hidden
                      className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent"
                    />
                  </>
                ) : (
                  <>
                    {/* Sliding colour wash */}
                    <div
                      aria-hidden
                      className={`animate-drift absolute inset-y-0 left-0 w-[200%] bg-gradient-to-r ${banners[i % banners.length]}`}
                      style={{ animationDelay: `${-i * 1.5}s` } as CSSProperties}
                    />
                    {/* dotted texture */}
                    <div
                      aria-hidden
                      className="absolute inset-0 opacity-30 [background-image:radial-gradient(var(--foreground)_1px,transparent_1px)] [background-size:14px_14px] [mask-image:linear-gradient(to_bottom,#000,transparent)]"
                    />
                  </>
                )}
                <span
                  className={
                    project.image
                      ? "relative"
                      : "icon-pop relative grid h-14 w-14 place-items-center rounded-2xl border border-white/20 bg-background/70 text-2xl font-bold text-foreground shadow-lg"
                  }
                >
                  {project.image ? null : project.name.charAt(0)}
                </span>
                <div className="relative flex items-center gap-2">
                  {project.freelance && (
                    <span className="rounded-full border border-accent-2/40 bg-background/80 px-2.5 py-0.5 text-[11px] font-medium text-accent-ink backdrop-blur-sm">
                      Freelance
                    </span>
                  )}
                  {project.url && (
                    <span className="grid h-8 w-8 place-items-center rounded-full bg-background/85 backdrop-blur-sm transition-colors group-hover:bg-foreground group-hover:text-background">
                      <ArrowIcon
                        width={15}
                        height={15}
                        className="-rotate-45 transition-transform duration-300 group-hover:rotate-0"
                      />
                    </span>
                  )}
                </div>
              </div>

              <div className="flex flex-1 flex-col p-5 sm:p-6">
                <h3 className="text-lg font-semibold transition-colors group-hover:text-accent-ink">
                  {project.name}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">
                  {project.description}
                </p>

                <div className="mt-4 flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <Badge key={tag} className="text-xs">
                      {tag}
                    </Badge>
                  ))}
                </div>

                {project.url && (
                  <span className="mt-4 inline-flex items-center gap-1.5 border-t border-border-soft pt-4 font-mono text-xs text-muted transition-colors group-hover:text-accent-3">
                    <span className="relative flex h-1.5 w-1.5">
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent-3 opacity-60" />
                      <span className="relative h-1.5 w-1.5 rounded-full bg-accent-3" />
                    </span>
                    {domainOf(project.url)}
                  </span>
                )}
              </div>

              {/* Announced by screen readers; keeps the accessible name a
                  superset of the visible text (WCAG 2.5.3 Label in Name). */}
              {project.url && (
                <span className="sr-only">(opens in a new tab)</span>
              )}
            </ProjectCard>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
