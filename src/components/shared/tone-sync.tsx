"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/** Blocks taller than this are split up, so the switch happens at one height on the page. */
const MAX_BLOCK = 160;

/**
 * Where on the page (0 = top, 1 = bottom) the text colours change. The numbers belong to
 * --page-gradient in globals.css: at 0.57 dark and white text are equally readable.
 */
function toneAt(position: number) {
  if (position < 0.22) return "light";
  if (position < 0.57) return "mid-light";
  if (position < 0.72) return "mid-dark";
  return "dark";
}

function hasOwnText(el: Element) {
  return [...el.childNodes].some(
    (node) => node.nodeType === Node.TEXT_NODE && node.textContent?.trim(),
  );
}

function applyTones() {
  const pageHeight = document.body.scrollHeight;
  const visit = (el: Element) => {
    // Surfaces have their own background, so they never change.
    if (!(el instanceof HTMLElement) || el.matches(".surface, .surface-dark")) return;
    const box = el.getBoundingClientRect();
    if (box.height === 0) {
      // "display: contents" wrappers have no box of their own, but their children do.
      if (getComputedStyle(el).display === "contents") [...el.children].forEach(visit);
      return;
    }
    if (box.height > MAX_BLOCK && el.childElementCount > 0 && !hasOwnText(el)) {
      delete el.dataset.tone;
      for (const child of el.children) visit(child);
      return;
    }
    el.dataset.tone = toneAt((box.top + window.scrollY + box.height / 2) / pageHeight);
  };
  document.querySelectorAll("main > *").forEach(visit);
}

/** Keeps text readable on the page gradient: dark text on the light part, white below. */
export function ToneSync() {
  const pathname = usePathname();

  useEffect(() => {
    // Wait until React has taken over the whole page before touching its elements.
    const first = setTimeout(applyTones, 60);
    const observer = new ResizeObserver(() => setTimeout(applyTones, 60));
    observer.observe(document.body);
    return () => {
      clearTimeout(first);
      observer.disconnect();
    };
  }, [pathname]);

  return null;
}
