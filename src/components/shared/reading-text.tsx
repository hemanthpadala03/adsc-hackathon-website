"use client";

import { Fragment, useEffect, useRef } from "react";

/** Paragraphs whose words light up one after the other as they are scrolled into reading height. */
export function ReadingText({
  paragraphs,
  className,
}: {
  paragraphs: string[];
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const words = [...el.querySelectorAll<HTMLElement>("[data-word]")];
    let frame = 0;
    const update = () => {
      frame = 0;
      const box = el.getBoundingClientRect();
      const start = window.innerHeight * 0.88;
      const reached = (start - box.top) / (box.height + window.innerHeight * 0.22);
      const lit = reached * words.length;
      words.forEach((word, i) => {
        word.style.opacity = String(Math.min(Math.max((lit - i) / 6, 0.3), 1));
      });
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
      {paragraphs.map((paragraph) => (
        <p key={paragraph}>
          {paragraph.split(" ").map((word, i) => (
            <Fragment key={i}>
              <span data-word>{word}</span>{" "}
            </Fragment>
          ))}
        </p>
      ))}
    </div>
  );
}
