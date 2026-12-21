"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { navLinks, profile, resumeUrl } from "../data/resume";
import { DownloadIcon } from "./ui/Icons";
import ThemeToggle from "./ui/ThemeToggle";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string>("");
  const linksRef = useRef<HTMLDivElement | null>(null);
  const [pill, setPill] = useState<{ x: number; w: number } | null>(null);

  // Slide the highlight pill under the active link.
  useLayoutEffect(() => {
    const el = linksRef.current?.querySelector<HTMLElement>(
      `a[href="${active}"]`
    );
    setPill(el ? { x: el.offsetLeft, w: el.offsetWidth } : null);
  }, [active]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Scroll-spy: highlight the nav link for the section in view.
  useEffect(() => {
    // "home" has no link: watching it clears the highlight back at the top.
    const ids = ["home", ...navLinks.map((l) => l.href.slice(1))];
    const sections = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(`#${entry.target.id}`);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );

    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
        scrolled
          ? "border-b border-border-soft bg-background/70 backdrop-blur-xl"
          : "border-b border-transparent"
      }`}
    >
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
        <a href="#home" className="group flex items-center gap-2 font-mono text-sm font-bold">
          <span className="grid h-8 w-8 place-items-center rounded-lg bg-gradient-to-br from-accent-1 to-accent-3 text-white shadow-lg transition-transform duration-500 group-hover:rotate-[360deg]">
            RR
          </span>
          <span className="hidden gradient-text sm:inline md:hidden lg:inline">{profile.name}</span>
        </a>

        {/* Desktop links */}
        <div ref={linksRef} className="relative hidden items-center gap-1 md:flex">
          <span
            aria-hidden
            className={`absolute inset-y-0 left-0 rounded-full border border-border-soft bg-card transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
              pill ? "opacity-100" : "opacity-0"
            }`}
            style={
              pill
                ? { transform: `translateX(${pill.x}px)`, width: pill.w }
                : undefined
            }
          />
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              aria-current={active === link.href ? "true" : undefined}
              className={`relative rounded-full px-4 py-2 text-sm transition-colors ${
                active === link.href
                  ? "text-foreground"
                  : "text-muted hover:text-foreground"
              }`}
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          {resumeUrl && (
            <a
              href={resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Download resume (PDF, opens in a new tab)"
              title="Download resume"
              className="inline-flex h-9 w-9 items-center justify-center gap-1.5 rounded-full border border-border-soft bg-card text-sm text-muted transition-colors hover:border-accent-1 hover:text-foreground lg:w-auto lg:px-3"
            >
              <DownloadIcon width={15} height={15} />
              <span className="hidden lg:inline">Resume</span>
            </a>
          )}
          <a
            href="#contact"
            className="btn-shine hidden rounded-full bg-gradient-to-r from-accent-1 via-accent-2 to-accent-3 px-4 py-2 text-sm font-medium text-white shadow-lg hover:scale-105 sm:inline-block"
          >
            Let&apos;s talk
          </a>

          {/* Mobile toggle */}
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle menu"
            aria-expanded={open}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-border-soft bg-card md:hidden"
          >
            <div className="space-y-1.5">
              <span
                className={`block h-0.5 w-5 bg-foreground transition-transform ${
                  open ? "translate-y-2 rotate-45" : ""
                }`}
              />
              <span
                className={`block h-0.5 w-5 bg-foreground transition-opacity ${
                  open ? "opacity-0" : ""
                }`}
              />
              <span
                className={`block h-0.5 w-5 bg-foreground transition-transform ${
                  open ? "-translate-y-2 -rotate-45" : ""
                }`}
              />
            </div>
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      <div
        className={`absolute inset-x-0 top-full border-b border-border-soft bg-background shadow-2xl transition-[opacity,transform,visibility] duration-300 ease-out md:hidden ${
          open
            ? "visible translate-y-0 opacity-100"
            : "pointer-events-none invisible -translate-y-2 opacity-0"
        }`}
      >
        <div className="flex flex-col gap-1 px-5 py-4">
          {navLinks.map((link, i) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              tabIndex={open ? undefined : -1}
              style={{ transitionDelay: open ? `${i * 40 + 60}ms` : "0ms" }}
              className={`rounded-lg px-3 py-2.5 text-sm transition-all duration-300 hover:bg-card hover:text-foreground ${
                active === link.href ? "text-foreground" : "text-muted"
              } ${open ? "translate-x-0 opacity-100" : "-translate-x-3 opacity-0"}`}
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contact"
            onClick={() => setOpen(false)}
            tabIndex={open ? undefined : -1}
            className="mt-2 rounded-lg bg-gradient-to-r from-accent-1 to-accent-3 px-3 py-2.5 text-center text-sm font-medium text-white"
          >
            Let&apos;s talk
          </a>
          {resumeUrl && (
            <a
              href={resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setOpen(false)}
              tabIndex={open ? undefined : -1}
              className="flex items-center justify-center gap-2 rounded-lg border border-border-soft px-3 py-2.5 text-sm font-medium"
            >
              <DownloadIcon width={15} height={15} />
              Download resume
              <span className="sr-only">(PDF, opens in a new tab)</span>
            </a>
          )}
        </div>
      </div>
    </header>
  );
}
