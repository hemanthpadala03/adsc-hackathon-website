"use client";

import { useRef, type PointerEvent, type ReactNode } from "react";

/**
 * Tilts its content in 3D towards the mouse, with a soft light that follows it
 * (styles: .tilt in globals.css). Touch and reduced motion leave it flat.
 */
export function Tilt({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  const onMove = (event: PointerEvent) => {
    const el = ref.current;
    if (!el || event.pointerType !== "mouse") return;
    const box = el.getBoundingClientRect();
    const x = (event.clientX - box.left) / box.width;
    const y = (event.clientY - box.top) / box.height;
    el.style.setProperty("--tilt-x", `${(0.5 - y) * 9}deg`);
    el.style.setProperty("--tilt-y", `${(x - 0.5) * 11}deg`);
    el.style.setProperty("--light-x", `${x * 100}%`);
    el.style.setProperty("--light-y", `${y * 100}%`);
  };
  const onLeave = () => {
    ref.current?.style.setProperty("--tilt-x", "0deg");
    ref.current?.style.setProperty("--tilt-y", "0deg");
  };

  return (
    <div
      ref={ref}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      className={`tilt ${className}`}
    >
      {children}
    </div>
  );
}
