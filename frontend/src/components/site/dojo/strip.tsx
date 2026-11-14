"use client";

import dynamic from "next/dynamic";
import type { SwordId } from "@/data/site";
import { cn } from "@/lib/utils";
import { useStage } from "./stage";

const StripCanvas = dynamic(() => import("./strip-canvas"), { ssr: false });

/** A section's sword, drawn from its scabbard as the section scrolls up. Drag spins it. */
export default function BladeStrip({ id, className }: { id: SwordId; className?: string }) {
  const { ref, dragRef, active, reduce, handlers } = useStage<HTMLDivElement>(0.012, 1.4);
  return (
    <div
      ref={ref}
      {...handlers}
      aria-hidden
      className={cn("relative h-[clamp(6.5rem,13vw,10rem)] cursor-grab touch-pan-y select-none active:cursor-grabbing", className)}
    >
      <StripCanvas id={id} reduce={reduce} active={active} dragRef={dragRef} />
    </div>
  );
}
