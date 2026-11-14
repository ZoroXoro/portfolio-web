"use client";

import { useEffect } from "react";
import Lenis from "lenis";

let lenis: Lenis | null = null;

/** Scroll to a section through the smooth scroller when it is running. */
export function scrollToSection(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  if (lenis) lenis.scrollTo(el, { offset: -72 });
  else el.scrollIntoView({ behavior: "auto" });
  history.replaceState(null, "", `#${id}`);
}

/**
 * Inertial scrolling for the public site, so the 3D scenes ride the scroll smoothly.
 * Skipped under reduced motion. Anchor links stay native, which keeps focus moving with them.
 */
export default function SmoothScroll() {
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    lenis = new Lenis({ autoRaf: true });
    return () => {
      lenis?.destroy();
      lenis = null;
    };
  }, []);
  return null;
}
