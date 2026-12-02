"use client";

import { useEffect, useState } from "react";

type TypewriterProps = {
  text: string;
  /** Index of the first character that is drawn as an outline instead of solid. */
  outlineFrom?: number;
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
export function Typewriter({ text, outlineFrom, speed = 60, className }: TypewriterProps) {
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

  const split = outlineFrom ?? text.length;
  const typed = text.slice(0, count);

  const render = (value: string) => (
    <>
      {value.slice(0, split)}
      {value.length > split ? <span className="text-outline">{value.slice(split)}</span> : null}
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
