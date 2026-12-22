"use client";

import { useEffect, useRef, type ReactNode } from "react";

/**
 * Sets --fill (0 to 1) on itself while it is scrolled through the middle of the window,
 * and data-lit on every child marked with data-step once the fill has reached it.
 * CSS does the rest. Everything is shown finished without JavaScript or with reduced motion.
 */
export function ScrollFill({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const steps = [...el.querySelectorAll<HTMLElement>("[data-step]")];
    let frame = 0;
    const update = () => {
      frame = 0;
      const box = el.getBoundingClientRect();
      const line = window.innerHeight * 0.72;
      const reached = Math.min(Math.max((line - box.top) / box.height, 0), 1);
      el.style.setProperty("--fill", String(reached));
      for (const step of steps) {
        step.dataset.lit = String(step.getBoundingClientRect().top + 24 < line);
      }
    };
    const request = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", request, { passive: true });
    window.addEventListener("resize", request);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", request);
      window.removeEventListener("resize", request);
    };
  }, []);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
