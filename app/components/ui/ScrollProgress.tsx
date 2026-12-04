"use client";

import { useEffect, useRef } from "react";

/**
 * Thin gradient bar pinned to the top that fills as the page scrolls.
 * Where CSS scroll timelines are supported the browser drives it entirely
 * (see `.scroll-progress` in globals.css); elsewhere a passive listener
 * writes the transform directly — no React state, so no re-renders.
 */
export default function ScrollProgress() {
  const barRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (CSS.supports("animation-timeline: scroll()")) return;
    const bar = barRef.current;
    if (!bar) return;

    let raf = 0;
    const update = () => {
      raf = 0;
      const height = document.documentElement.scrollHeight - window.innerHeight;
      const p = height > 0 ? window.scrollY / height : 0;
      bar.style.transform = `scaleX(${p})`;
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <div className="fixed inset-x-0 top-0 z-50 h-[3px]" aria-hidden>
      <div
        ref={barRef}
        className="scroll-progress h-full w-full bg-gradient-to-r from-accent-1 via-accent-2 to-accent-3"
      />
    </div>
  );
}
