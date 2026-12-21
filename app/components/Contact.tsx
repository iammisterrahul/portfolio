import type { CSSProperties } from "react";
import { profile, resumeUrl } from "../data/resume";
import Reveal from "./ui/Reveal";
import {
  ArrowIcon,
  DownloadIcon,
  GitHubIcon,
  LinkedInIcon,
  MailIcon,
  PhoneIcon,
  PinIcon,
  WhatsAppIcon,
} from "./ui/Icons";

const phoneDigits = profile.phone.replace(/\D/g, "");
const mapsQuery = encodeURIComponent(
  `${profile.city}, ${profile.region}, India`
);

// Every essential channel. Entries with an empty href are hidden, so
// GitHub appears automatically once its URL is set in resume.ts.
const channels = [
  {
    label: "Email",
    value: profile.email,
    href: `mailto:${profile.email}`,
    Icon: MailIcon,
  },
  {
    label: "WhatsApp",
    value: profile.phone,
    href: `https://wa.me/${phoneDigits}`,
    Icon: WhatsAppIcon,
  },
  {
    label: "Phone",
    value: profile.phone,
    href: `tel:${profile.phone.replace(/\s+/g, "")}`,
    Icon: PhoneIcon,
  },
  {
    label: "LinkedIn",
    value: profile.linkedinLabel,
    href: profile.linkedin,
    Icon: LinkedInIcon,
  },
  {
    label: "GitHub",
    value: profile.githubLabel,
    href: profile.github,
    Icon: GitHubIcon,
  },
  {
    label: "Location",
    value: `${profile.city}, ${profile.region}`,
    href: `https://www.google.com/maps/search/?api=1&query=${mapsQuery}`,
    Icon: PinIcon,
  },
].filter((channel) => channel.href);

export default function Contact() {
  return (
    <section
      id="contact"
      className="relative z-10 mx-auto w-full max-w-6xl scroll-mt-24 px-5 py-20 sm:px-8 sm:py-28"
    >
      <Reveal>
        {/* Light beam travelling the card's edge; the inner surface is
            opaque (background + card tint) so only the edge shows it. */}
        <div
          className="beam-border rounded-3xl p-[2px]"
          style={
            {
              "--beam-radius": "1.5rem",
              "--beam-speed": "12s",
              "--beam-length": "280px",
            } as CSSProperties
          }
        >
        <div className="relative overflow-hidden rounded-[calc(1.5rem-2px)] bg-background px-5 py-10 text-center [background-image:linear-gradient(var(--card),var(--card))] sm:p-14">
          {/* soft glows */}
          <div className="animate-blob-1 pointer-events-none absolute left-1/2 top-0 h-40 w-40 -translate-x-1/2 rounded-full bg-accent-2/30 blur-[80px]" />
          <div className="animate-blob-2 pointer-events-none absolute bottom-0 right-10 h-32 w-32 rounded-full bg-accent-3/20 blur-[70px]" />

          <span className="relative font-mono text-xs uppercase tracking-[0.25em] text-accent-ink">
            Get in touch
          </span>
          <h2 className="relative mx-auto mt-4 max-w-2xl text-3xl font-bold tracking-tight text-balance sm:text-5xl">
            Let&apos;s build something{" "}
            <span className="gradient-text">amazing together</span>
          </h2>
          <p className="relative mx-auto mt-4 max-w-xl text-muted">
            Have a project in mind or a role to fill? {profile.availability},{" "}
            {profile.workPreference.charAt(0).toLowerCase() +
              profile.workPreference.slice(1)}{" "}
            — reach out and let&apos;s talk.
          </p>

          <div className="relative mt-8 flex flex-wrap items-center justify-center gap-3">
            <a
              href={`mailto:${profile.email}`}
              className="btn-shine group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-accent-1 via-accent-2 to-accent-3 px-7 py-3.5 text-sm font-medium text-white shadow-lg hover:scale-105"
            >
              Say hello
              <ArrowIcon className="transition-transform group-hover:translate-x-1" />
            </a>
            {resumeUrl && (
                <a
                  href={resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2 rounded-full border border-border-soft bg-card px-7 py-3.5 text-sm font-medium transition-all hover:-translate-y-0.5 hover:border-accent-1"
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

          <div className="relative mx-auto mt-10 grid max-w-3xl grid-cols-1 gap-3 min-[420px]:grid-cols-2 sm:grid-cols-3 sm:gap-4">
            {channels.map(({ label, value, href, Icon }, i) => (
              <a
                key={label}
                href={href}
                target={href.startsWith("http") ? "_blank" : undefined}
                rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
                className="spotlight pop group flex min-w-0 flex-col min-[420px]:max-sm:last:odd:col-span-2 items-center gap-2 rounded-2xl border border-border-soft bg-card p-4 transition-[border-color,transform] duration-300 hover:-translate-y-1 hover:border-accent-1 sm:p-5"
                style={{ "--i": i } as CSSProperties}
              >
                <span className="icon-pop grid h-10 w-10 place-items-center rounded-full bg-gradient-to-br from-accent-1/20 to-accent-3/20 text-accent-ink">
                  <Icon />
                </span>
                <span className="text-xs uppercase tracking-wider text-muted">
                  {label}
                </span>
                <span className="max-w-full break-words text-sm font-medium [overflow-wrap:anywhere] transition-colors group-hover:text-accent-ink">
                  {/* Let a long email wrap at the "@" rather than mid-word. */}
                  {value.includes("@") ? (
                    <>
                      {value.slice(0, value.indexOf("@"))}
                      <wbr />
                      {value.slice(value.indexOf("@"))}
                    </>
                  ) : (
                    value
                  )}
                </span>
                {href.startsWith("http") && (
                  // Screen-reader-only, so the accessible name stays a superset
                  // of the visible text (WCAG 2.5.3 Label in Name).
                  <span className="sr-only">(opens in a new tab)</span>
                )}
              </a>
            ))}
          </div>
        </div>
        </div>
      </Reveal>
    </section>
  );
}
