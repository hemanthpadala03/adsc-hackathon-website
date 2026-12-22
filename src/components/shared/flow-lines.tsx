"use client";

import { useEffect, useRef } from "react";

const LINES = 14;

/**
 * Waves of light behind the hero, echoing the lines in the logo. They drift by themselves,
 * bend around the mouse or a finger, and carry small signals from left to right.
 * With reduced motion one still picture is drawn. Hidden from assistive technology.
 */
export function FlowLines({ className }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const context = canvas?.getContext("2d");
    const area = canvas?.parentElement;
    if (!canvas || !context || !area) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let frame = 0;
    let last = 0;
    let time = 4;
    let width = 0;
    let height = 0;
    let strength = 0;
    let wanted = 0;
    const pointer = { x: 0, y: 0 };
    const goal = { x: 0, y: 0 };
    let colours: CanvasGradient;

    const resize = () => {
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = width * ratio;
      canvas.height = height * ratio;
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      colours = context.createLinearGradient(0, 0, width, 0);
      colours.addColorStop(0, "#2d64ee");
      colours.addColorStop(0.55, "#3aa0ff");
      colours.addColorStop(1, "#19c3b0");
      if (still) paint();
    };

    const heightAt = (x: number, line: number) => {
      const t = x / width;
      const spread = (line - LINES / 2) * (5 + t * 13);
      const rise = height * (0.86 - 0.5 * t * t * (1.6 - 0.6 * t));
      const wave =
        Math.sin(t * 5 + time * 0.55 + line * 0.16) * height * 0.035 +
        Math.sin(t * 11 - time * 0.8 + line * 0.3) * height * 0.012;
      const y = rise + spread + wave;
      // Lines are pushed away from the pointer, most strongly right next to it.
      const dx = (x - pointer.x) / 170;
      const dy = (y - pointer.y) / 80;
      return y + Math.exp(-dx * dx - dy * dy * 0.5) * dy * strength * 70;
    };

    const paint = () => {
      context.clearRect(0, 0, width, height);
      context.strokeStyle = colours;
      context.fillStyle = colours;
      const step = Math.max(width / 110, 7);
      // On phones the lines run behind the text, so they are fainter.
      const faint = width < 768 ? 0.45 : 1;
      for (let line = 0; line < LINES; line++) {
        context.beginPath();
        for (let x = -step; x <= width + step; x += step) {
          context.lineTo(x, heightAt(x, line));
        }
        context.globalAlpha = faint * (0.22 + 0.2 * Math.sin(line * 1.7) ** 2);
        context.lineWidth = 1.2;
        context.stroke();

        // A signal with a fading tail runs along every line.
        const speed = 0.05 + ((line * 37) % 10) * 0.004;
        const head = ((time * speed + line * 0.381) % 1.25) * width;
        for (let i = 0; i < 16; i++) {
          const x = head - i * 7;
          context.globalAlpha = faint * 0.85 * (1 - i / 16) ** 2;
          context.beginPath();
          context.arc(x, heightAt(x, line), 2.4 * (1 - i / 22), 0, 7);
          context.fill();
        }
      }
      context.globalAlpha = 1;
    };

    const loop = (now: number) => {
      const delta = Math.min((now - last) / 1000, 0.05);
      last = now;
      time += delta;
      const ease = 1 - Math.exp(-delta * 7);
      pointer.x += (goal.x - pointer.x) * ease;
      pointer.y += (goal.y - pointer.y) * ease;
      strength += (wanted - strength) * ease;
      paint();
      frame = requestAnimationFrame(loop);
    };

    const onMove = (event: PointerEvent) => {
      const box = canvas.getBoundingClientRect();
      goal.x = event.clientX - box.left;
      goal.y = event.clientY - box.top;
      if (wanted === 0) Object.assign(pointer, goal);
      wanted = 1;
    };
    const onLeave = () => {
      wanted = 0;
    };

    const sizes = new ResizeObserver(resize);
    sizes.observe(canvas);
    resize();
    if (still) return () => sizes.disconnect();

    const visible = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      if (!entry.isIntersecting) return;
      last = performance.now();
      frame = requestAnimationFrame(loop);
    });
    visible.observe(canvas);
    area.addEventListener("pointermove", onMove);
    area.addEventListener("pointerdown", onMove);
    area.addEventListener("pointerleave", onLeave);
    area.addEventListener("pointercancel", onLeave);
    return () => {
      cancelAnimationFrame(frame);
      sizes.disconnect();
      visible.disconnect();
      area.removeEventListener("pointermove", onMove);
      area.removeEventListener("pointerdown", onMove);
      area.removeEventListener("pointerleave", onLeave);
      area.removeEventListener("pointercancel", onLeave);
    };
  }, []);

  return <canvas ref={ref} aria-hidden="true" className={className} />;
}
