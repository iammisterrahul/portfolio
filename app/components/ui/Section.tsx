import type { ReactNode } from "react";
import Reveal from "./Reveal";

type SectionProps = {
  id: string;
  eyebrow?: string;
  /** Optional section number shown before the eyebrow, e.g. "01". */
  index?: string;
  title: string;
  description?: string;
  children: ReactNode;
  className?: string;
};

/** Consistent section shell: anchor id, heading block, container width. */
export default function Section({
  id,
  eyebrow,
  index,
  title,
  description,
  children,
  className = "",
}: SectionProps) {
  return (
    <section
      id={id}
      className={`relative z-10 mx-auto w-full max-w-6xl scroll-mt-24 px-5 py-16 sm:px-8 sm:py-24 lg:py-28 ${className}`}
    >
      <Reveal className="mb-10 max-w-2xl sm:mb-12">
        {eyebrow && (
          <span className="mb-3 flex items-center gap-3 font-mono text-xs uppercase tracking-[0.25em] text-accent-ink">
            {index && <span className="text-muted">{index}</span>}
            <span
              aria-hidden
              className="eyebrow-line h-px w-10 bg-gradient-to-r from-accent-1 to-accent-3"
            />
            {eyebrow}
          </span>
        )}
        <h2 className="text-3xl font-bold tracking-tight text-balance sm:text-4xl md:text-5xl">
          {title}
        </h2>
        {description && (
          <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">
            {description}
          </p>
        )}
      </Reveal>
      {children}
    </section>
  );
}
