import type { CSSProperties } from "react";
import { profile, resumeUrl, stats } from "../data/resume";
import CountUp from "./ui/CountUp";
import ProfilePhoto from "./ui/ProfilePhoto";
import {
  ArrowIcon,
  DownloadIcon,
  HandWaveIcon,
  LinkedInIcon,
  MailIcon,
  PinIcon,
} from "./ui/Icons";

// Server-only flag, so it never reaches the client bundle. Unset (or anything
// other than "false") keeps the badge visible.
const showAvailability = process.env.SHOW_AVAILABILITY_BADGE !== "false";

/** Words cycled after "I build". The first is repeated for a seamless loop. */
const buildWords = [
  "scalable web apps",
  "Web3 dApps",
  "pixel-perfect UIs",
  "blazing-fast frontends",
];

/** Staggered CSS entrance delay — runs from first paint, no JS needed. */
const d = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;

export default function Hero() {
  return (
    <section
      id="home"
      className="relative z-10 mx-auto flex min-h-[100svh] w-full max-w-6xl flex-col justify-center px-5 pb-16 pt-24 sm:px-8 sm:pt-28"
    >
      <div className="grid items-center gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-12">
        {/* Left: copy */}
        <div className="min-w-0">
          {showAvailability && (
            <div className="enter" style={d(0)}>
              <span className="inline-flex items-center gap-2 rounded-full border border-border-soft bg-card px-4 py-1.5 text-sm text-muted">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-green-500" />
                </span>
                {profile.availability}
              </span>
            </div>
          )}

          <h1
            className="enter mt-6 text-[2.6rem] font-bold leading-[1.05] tracking-tight sm:text-6xl md:text-7xl"
            style={d(80)}
          >
            Hi
            <span
              aria-hidden
              className="animate-wave mx-1 inline-grid h-[0.8em] w-[0.8em] translate-y-[0.05em] place-items-center align-baseline text-accent-ink"
            >
              <HandWaveIcon width="100%" height="100%" strokeWidth={2.2} />
            </span>
            , I&apos;m{" "}
            <span className="gradient-text animate-shine whitespace-nowrap">
              {profile.name}
            </span>
          </h1>

          <div className="enter" style={d(160)}>
            <p className="mt-4 text-lg font-medium text-foreground/90 sm:text-2xl">
              {profile.title}
            </p>
            <p className="mt-1 font-mono text-sm text-accent-ink">{profile.stack}</p>
          </div>

          {/* Rotating "I build …" line. The animated copy is hidden from
              assistive tech; the sr-only sentence reads once, in full. */}
          <p
            className="enter mt-5 flex flex-wrap items-baseline gap-x-2 text-lg font-semibold sm:text-xl"
            style={d(220)}
          >
            <span className="sr-only">I build {buildWords.join(", ")}.</span>
            <span aria-hidden className="text-muted">
              I build
            </span>
            <span
              aria-hidden
              className="inline-block h-[1.5em] overflow-hidden align-bottom"
            >
              <span className="animate-words flex flex-col">
                {[...buildWords, buildWords[0]].map((w, i) => (
                  <span key={i} className="gradient-text block h-[1.5em] leading-[1.5em]">
                    {w}
                  </span>
                ))}
              </span>
            </span>
          </p>

          <p
            className="enter mt-4 max-w-xl text-base leading-relaxed text-muted sm:text-lg"
            style={d(280)}
          >
            {profile.tagline}
          </p>

          <div
            className="enter mt-8 flex flex-wrap items-center gap-3"
            style={d(340)}
          >
            <a
              href="#projects"
              className="btn-shine group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-accent-1 via-accent-2 to-accent-3 px-6 py-3 text-sm font-medium text-white shadow-lg hover:scale-105"
            >
              View my work
              <ArrowIcon className="transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href="#contact"
              className="group inline-flex items-center gap-2 rounded-full border border-border-soft bg-card px-6 py-3 text-sm font-medium transition-all hover:-translate-y-0.5 hover:border-accent-1"
            >
              <MailIcon
                width={16}
                height={16}
                className="transition-transform group-hover:-rotate-12"
              />
              Get in touch
            </a>
            {resumeUrl && (
              <a
                href={resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 rounded-full border border-border-soft bg-card px-6 py-3 text-sm font-medium transition-all hover:-translate-y-0.5 hover:border-accent-1"
              >
                <DownloadIcon
                  width={16}
                  height={16}
                  className="transition-transform group-hover:translate-y-0.5"
                />
                Download resume
                <span className="sr-only">(PDF, opens in a new tab)</span>
              </a>
            )}
          </div>

          <div
            className="enter mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-muted"
            style={d(400)}
          >
            <span className="inline-flex items-center gap-1.5">
              <PinIcon width={15} height={15} /> {profile.location}
            </span>
            <span>{profile.workPreference}</span>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-w-0 items-center gap-1.5 break-all transition-colors hover:text-foreground"
            >
              <LinkedInIcon width={15} height={15} className="shrink-0" />{" "}
              {profile.linkedinLabel}
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          </div>
        </div>

        {/* Right: photo */}
        <div
          className="enter-scale mx-auto w-full max-w-[17rem] sm:max-w-sm"
          style={d(120)}
        >
          <ProfilePhoto
            src={profile.photo}
            srcLight={profile.photoLight}
            alt={`Portrait of ${profile.name}`}
          />
        </div>
      </div>

      {/* Stats */}
      <div
        className="enter mt-14 grid grid-cols-2 gap-3 sm:mt-16 sm:grid-cols-4 sm:gap-4"
        style={d(480)}
      >
        {stats.map((s) => (
          <div
            key={s.label}
            className="spotlight gradient-border glass rounded-2xl border border-border-soft p-4 text-center transition-transform duration-300 hover:-translate-y-1 sm:p-6"
          >
            <div className="gradient-text text-3xl font-bold sm:text-4xl">
              <CountUp value={s.value} delay={500} />
            </div>
            <div className="mt-1 text-xs text-muted sm:text-sm">{s.label}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
