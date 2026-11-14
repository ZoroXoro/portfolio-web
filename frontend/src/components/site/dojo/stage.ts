"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import type { DragState } from "./rack-canvas";

const MOTION = "(prefers-reduced-motion: reduce)";
const prefersReduced = () => matchMedia(MOTION).matches;
function subscribeMotion(onChange: () => void) {
  const query = matchMedia(MOTION);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

/**
 * Shared plumbing for a 3D stage: renders only while on screen, reads reduced motion,
 * and turns a horizontal drag into a bounded angle the scene eases toward.
 */
export function useStage<T extends HTMLElement>(sensitivity: number, limit: number) {
  const ref = useRef<T>(null);
  const dragRef = useRef<DragState>({ yaw: 0, from: null, base: 0 });
  const [active, setActive] = useState(false);
  const reduce = useSyncExternalStore(subscribeMotion, prefersReduced, () => false);

  useEffect(() => {
    const io = new IntersectionObserver(([entry]) => setActive(entry.isIntersecting), { rootMargin: "120px" });
    io.observe(ref.current!);
    return () => io.disconnect();
  }, []);

  const end = () => {
    dragRef.current.from = null;
  };
  const handlers = {
    onPointerDown: (e: React.PointerEvent) => {
      dragRef.current.from = e.clientX;
      dragRef.current.base = dragRef.current.yaw;
    },
    onPointerMove: (e: React.PointerEvent) => {
      const d = dragRef.current;
      if (d.from !== null) d.yaw = Math.max(-limit, Math.min(limit, d.base + (e.clientX - d.from) * sensitivity));
    },
    onPointerUp: end,
    onPointerCancel: end,
    onPointerLeave: end,
  };

  return { ref, dragRef, active, reduce, handlers };
}
