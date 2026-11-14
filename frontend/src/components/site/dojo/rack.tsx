"use client";

import dynamic from "next/dynamic";
import { useState } from "react";
import { ArrowDown } from "lucide-react";
import { swords, type SwordId } from "@/data/site";
import { cn } from "@/lib/utils";
import { scrollToSection } from "../smooth-scroll";
import { useStage } from "./stage";

const RackCanvas = dynamic(() => import("./rack-canvas"), { ssr: false });

/** The sword rack: a draggable 3D stand, and beneath it the same three swords as plain links. */
export default function SwordRack({ counts }: { counts: Record<SwordId, string> }) {
  const [hovered, setHovered] = useState<SwordId | null>(null);
  const { ref, dragRef, active, reduce, handlers } = useStage<HTMLDivElement>(0.006, 0.9);

  return (
    <div>
      <div
        ref={ref}
        {...handlers}
        role="img"
        aria-label="Zoro's three swords on a lacquered rack: Wado Ichimonji, Sandai Kitetsu and Enma. Drag to turn the rack."
        className={cn(
          "relative aspect-[16/10] touch-pan-y select-none lg:aspect-[6/5]",
          hovered ? "cursor-pointer" : "cursor-grab active:cursor-grabbing"
        )}
      >
        <RackCanvas
          hovered={hovered}
          onHover={setHovered}
          onPick={(id) => scrollToSection(swords.find((s) => s.id === id)!.section)}
          dragRef={dragRef}
          reduce={reduce}
          active={active}
        />
      </div>

      <ul className="border-t border-rule">
        {swords.map((s) => (
          <li key={s.id} className="border-b border-border">
            <a
              href={`#${s.section}`}
              onPointerEnter={() => setHovered(s.id)}
              onPointerLeave={() => setHovered(null)}
              onFocus={() => setHovered(s.id)}
              onBlur={() => setHovered(null)}
              className="group grid min-h-14 grid-cols-[5.75rem_1fr_auto] items-center gap-x-4 py-2.5"
            >
              <span lang="ja" className={cn("brush whitespace-nowrap text-[1.0625rem] transition-colors duration-200", hovered === s.id ? "text-seal" : "text-muted-foreground")}>
                {s.kanji}
              </span>
              <span>
                <span className="block font-semibold leading-tight group-hover:underline">{s.name}</span>
                <span className="block text-[0.9375rem] text-muted-foreground">
                  {s.guards} · {counts[s.id]}
                </span>
              </span>
              <ArrowDown size={16} aria-hidden className="transition-transform duration-200 group-hover:translate-y-0.5" />
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
