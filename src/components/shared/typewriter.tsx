"use client";

import { useEffect, useState } from "react";

type TypewriterProps = {
  text: string;
  /** [start, end) character range drawn in the accent blue (the AI in sustAInIT). */
  highlight?: [number, number];
  /** Milliseconds per character. */
  speed?: number;
  className?: string;
};

/**
 * Types its text out once, with a blinking caret.
 * - Screen readers and search engines get the full text from the first render.
 * - People who prefer reduced motion see the full text with no animation.
 * - Without JavaScript the full text appears after 3 seconds (see .typing-ghost in globals.css).
 * The invisible "ghost" copy reserves the final size so the layout never jumps while typing.
 */
export function Typewriter({ text, highlight, speed = 60, className }: TypewriterProps) {
  const [count, setCount] = useState(0);
  const [state, setState] = useState<"pending" | "running" | "done">("pending");

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      timer = setTimeout(() => {
        setCount(text.length);
        setState("done");
      }, 0);
      return () => clearTimeout(timer);
    }
    let index = 0;
    const tick = () => {
      index += 1;
      setState("running");
      setCount(index);
      if (index < text.length) {
        timer = setTimeout(tick, speed);
      } else {
        timer = setTimeout(() => setState("done"), 1400);
      }
    };
    timer = setTimeout(tick, 350);
    return () => clearTimeout(timer);
  }, [text, speed]);

  const typed = text.slice(0, count);
  const [from, to] = highlight ?? [text.length, text.length];

  const render = (value: string) => (
    <>
      {value.slice(0, from)}
      {value.length > from ? <span className="text-ai">{value.slice(from, to)}</span> : null}
      {value.length > to ? value.slice(to) : null}
    </>
  );

  return (
    <span className={`typing relative block ${className ?? ""}`} data-state={state}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true" className="typing-ghost block">
        {render(text)}
      </span>
      <span aria-hidden="true" className="absolute inset-0 block">
        {render(typed)}
        {state !== "done" ? <span className="typing-caret" /> : null}
      </span>
    </span>
  );
}
