"use client";

import { useEffect, useRef } from "react";

/** Max tilt in degrees for `.tilt` cards. */
const MAX_TILT = 6;

/**
 * One delegated pointer listener drives every hover effect on the page:
 *  - `.spotlight` cards get --mx/--my so a glow follows the cursor
 *  - `.tilt` cards get --rx/--ry for a subtle 3D tilt
 *  - a soft ambient glow trails the cursor
 *
 * Writes are batched into a single rAF and go straight to CSS custom
 * properties, so nothing re-renders. It only activates on fine pointers
 * (mouse/trackpad) — touch devices never pay for it.
 */
export default function PointerEffects() {
  const glowRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)");
    if (!fine.matches) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");

    const glow = glowRef.current;
    let raf = 0;
    let x = 0;
    let y = 0;
    let target: Element | null = null;
    let tilted: HTMLElement | null = null;

    const resetTilt = () => {
      if (!tilted) return;
      tilted.style.removeProperty("--rx");
      tilted.style.removeProperty("--ry");
      tilted = null;
    };

    const update = () => {
      raf = 0;

      if (glow) {
        glow.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      }

      const spot = target?.closest<HTMLElement>(".spotlight");
      if (spot) {
        const r = spot.getBoundingClientRect();
        spot.style.setProperty("--mx", `${x - r.left}px`);
        spot.style.setProperty("--my", `${y - r.top}px`);
      }

      const tilt = reduce.matches
        ? null
        : target?.closest<HTMLElement>(".tilt") ?? null;
      if (tilt !== tilted) resetTilt();
      if (tilt) {
        const r = tilt.getBoundingClientRect();
        const px = (x - r.left) / r.width - 0.5;
        const py = (y - r.top) / r.height - 0.5;
        tilt.style.setProperty("--rx", `${(-py * MAX_TILT).toFixed(2)}deg`);
        tilt.style.setProperty("--ry", `${(px * MAX_TILT).toFixed(2)}deg`);
        tilted = tilt;
      }
    };

    const onMove = (e: PointerEvent) => {
      x = e.clientX;
      y = e.clientY;
      target = e.target as Element | null;
      glow?.classList.add("is-active");
      if (!raf) raf = requestAnimationFrame(update);
    };

    const onLeave = () => {
      glow?.classList.remove("is-active");
      resetTilt();
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return <div ref={glowRef} className="cursor-glow" aria-hidden />;
}
