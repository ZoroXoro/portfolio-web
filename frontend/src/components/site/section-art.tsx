"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { sectionArt } from "@/data/site";
import { cn } from "@/lib/utils";

/**
 * A character cut-out at the head of a section: it slides in from its side, drifts against the
 * scroll for depth and breathes. Decorative only; the parent must be `relative` and its content z-[1].
 */
export default function SectionArt({ section, className }: { section: string; className?: string }) {
  const art = sectionArt[section];
  return art ? <Art art={art} className={className} /> : null;
}

// Hooks live here so useScroll's target ref is always attached
function Art({ art, className }: { art: (typeof sectionArt)[string]; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const still = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], still ? [0, 0] : [60, -60]);
  const left = art.side === "left";
  return (
    <motion.div
      ref={ref}
      aria-hidden
      style={{ y }}
      className={cn(
        "pointer-events-none absolute z-0 w-[clamp(8rem,20vw,17rem)] select-none opacity-25 sm:opacity-100",
        left ? "left-0" : "right-0",
        className,
      )}
    >
      <motion.div
        initial={still ? false : { opacity: 0, x: left ? -70 : 70, filter: "blur(10px)" }}
        whileInView={{ opacity: 1, x: 0, filter: "blur(0px)" }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
      >
        <motion.div
          animate={still ? undefined : { y: [0, -12, 0], rotate: [0, left ? 0.8 : -0.8, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        >
          <Image
            src={art.src}
            alt=""
            width={art.width}
            height={art.height}
            sizes="(min-width: 640px) 20vw, 8rem"
            className="h-auto w-full drop-shadow-[0_30px_32px_rgb(0_0_0/0.45)]"
          />
        </motion.div>
      </motion.div>
    </motion.div>
  );
}
