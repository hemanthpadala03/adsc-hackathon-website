"use client";

import { useEffect, useRef, useState } from "react";

import { createPillarScene } from "@/features/pillars/scene";
import type { Pillar } from "@/types/content";

type Props = { id: string; eyebrow: string; title: string; pillars: Pillar[] };

/**
 * A scene that stays in place while you scroll through it. Thousands of particles form four
 * pillars of light, then rebuild themselves as a new shape for each theme.
 * The texts are always in the page. Visitors who prefer reduced motion, or whose browser
 * has no WebGL or JavaScript, get them as a plain list (styles: .journey in globals.css).
 */
export function PillarJourney({ id, eyebrow, title, pillars }: Props) {
  const rootRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [active, setActive] = useState(0);
  const steps = pillars.length;

  useEffect(() => {
    const root = rootRef.current;
    const canvas = canvasRef.current;
    if (!root || !canvas) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const scene = createPillarScene(canvas);
    if (!scene) {
      root.dataset.plain = "";
      return;
    }

    const onScroll = () => {
      const box = root.getBoundingClientRect();
      const stage = canvas.clientHeight;
      const travelled = (96 - box.top) / Math.max(root.offsetHeight - stage, 1);
      const position = Math.min(Math.max(travelled, 0), 1) * steps;
      // Hold each shape for a while, then change during the middle of the step.
      const step = Math.min(Math.floor(position), steps - 1);
      const t = Math.min(Math.max((position - step - 0.3) / 0.5, 0), 1);
      scene.setProgress(step + t);
      setActive(step + (t > 0.5 ? 1 : 0));
    };
    const onPointer = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      const box = canvas.getBoundingClientRect();
      scene.setPointer(event.clientX - box.left, event.clientY - box.top);
    };
    const stage = canvas.parentElement;
    // Only draw while the scene is on screen.
    const observer = new IntersectionObserver(
      ([entry]) => (entry.isIntersecting ? scene.start() : scene.stop()),
      { threshold: 0.15 },
    );
    observer.observe(canvas);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    stage?.addEventListener("pointermove", onPointer);
    stage?.addEventListener("pointerleave", scene.clearPointer);
    onScroll();
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      stage?.removeEventListener("pointermove", onPointer);
      stage?.removeEventListener("pointerleave", scene.clearPointer);
      scene.destroy();
    };
  }, [steps]);

  const goTo = (step: number) => {
    const root = rootRef.current;
    const canvas = canvasRef.current;
    if (!root || !canvas) return;
    const start = root.getBoundingClientRect().top + window.scrollY - 96;
    const length = root.offsetHeight - canvas.clientHeight;
    window.scrollTo({ top: start + (length * step) / steps + 1 });
  };

  return (
    <div ref={rootRef} className="journey surface-dark">
      <noscript>
        <style>{`.journey{height:auto!important}.journey-stage{position:static!important;height:auto!important}.journey-slide{position:static!important;opacity:1!important;transform:none!important}`}</style>
      </noscript>
      <div className="journey-stage">
        <canvas ref={canvasRef} className="journey-canvas" aria-hidden="true" />
        <div className="journey-texts">
          <div className="journey-slide" data-active={active === 0 || undefined}>
            <p className="text-sm font-medium tracking-wide text-eyebrow">{eyebrow}</p>
            <h2
              id={id}
              className="mt-3 font-serif text-5xl leading-none text-foreground md:text-7xl"
            >
              {title}
            </h2>
          </div>
          <ol className="contents">
            {pillars.map((pillar, i) => (
              <li
                key={pillar.index}
                className="journey-slide"
                data-active={active === i + 1 || undefined}
              >
                <span className="font-serif text-lg text-eyebrow">{pillar.index}</span>
                <h3 className="mt-3 font-serif text-3xl leading-tight text-foreground md:text-5xl">
                  {pillar.title}
                </h3>
                <p className="mt-5 max-w-md leading-relaxed text-muted-foreground md:text-lg">
                  {pillar.description}
                </p>
              </li>
            ))}
          </ol>
        </div>
        <div className="journey-nav">
          {pillars.map((pillar, i) => (
            <button
              key={pillar.index}
              type="button"
              onClick={() => goTo(i + 1)}
              aria-label={`Show ${pillar.title}`}
              aria-current={active === i + 1 ? "step" : undefined}
              className="journey-dot"
            />
          ))}
        </div>
      </div>
    </div>
  );
}
