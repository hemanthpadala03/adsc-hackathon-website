"use client";

import { useEffect, useState } from "react";

const units = [
  { label: "days", seconds: 86400 },
  { label: "hours", seconds: 3600 },
  { label: "minutes", seconds: 60 },
  { label: "seconds", seconds: 1 },
];

function split(total: number) {
  let rest = Math.max(total, 0);
  return units.map(({ label, seconds }) => {
    const value = Math.floor(rest / seconds);
    rest -= value * seconds;
    return { label, value: String(value).padStart(2, "0") };
  });
}

/** Live countdown. Digits that change roll over; the box keeps its size while loading. */
export function Countdown({ to, label }: { to: string; label: string }) {
  const [left, setLeft] = useState<number | null>(null);

  useEffect(() => {
    const update = () => setLeft(Math.floor((Date.parse(to) - Date.now()) / 1000));
    const first = setTimeout(update, 0);
    const timer = setInterval(update, 1000);
    return () => {
      clearTimeout(first);
      clearInterval(timer);
    };
  }, [to]);

  if (left !== null && left <= 0) return null;
  const parts = split(left ?? 0);

  return (
    <div
      role="timer"
      aria-live="off"
      aria-label={label}
      className="mt-8 flex gap-2 sm:gap-3"
    >
      {parts.map((part) => (
        <div
          key={part.label}
          className="surface w-[4.5rem] rounded-xl border border-border bg-white/70 py-3 text-center shadow-sm backdrop-blur sm:w-24"
        >
          <span className="flex justify-center font-serif text-3xl font-bold text-foreground tabular-nums sm:text-4xl">
            {left === null
              ? "––"
              : [...part.value].map((digit, i) => (
                  <span key={`${i}-${digit}`} className="digit-roll">
                    {digit}
                  </span>
                ))}
          </span>
          <span className="mt-1 block text-xs text-muted-foreground">{part.label}</span>
        </div>
      ))}
    </div>
  );
}
