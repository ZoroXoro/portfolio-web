import type { ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";
import type { Profile, Specimen } from "@/lib/portfolio";
import { shippedSites } from "@/data/shipped-sites";
import { swords } from "@/data/site";
import { cn } from "@/lib/utils";
import Cut from "../dojo/cut";
import SectionArt from "../section-art";
import BladeStrip from "../dojo/strip";
import ShippedIndex from "../shipped-index";
import { Cord, SpecimenList } from "../specimen";

export const projects = (n: number) => `${n} project${n === 1 ? "" : "s"}`;

type Sword = (typeof swords)[number];

/** One sword, one wall: kanji and title, the blade drawn on scroll, then its plaques behind shoji doors. */
function SwordWall({ sword, title, note, className, children }: { sword: Sword; title: string; note: string; className?: string; children: ReactNode }) {
  const id = sword.section;
  return (
    <section id={id} aria-labelledby={`${id}-title`} className={cn("relative scroll-mt-16", className)}>
      <SectionArt section={id} className="-top-6 lg:-mx-36" />
      <div className="relative z-[1] grid grid-cols-[auto_minmax(0,1fr)] gap-x-5 border-t border-rule pt-6 sm:gap-x-8">
        <p
          lang="ja"
          aria-hidden
          className="brush row-span-2 text-[clamp(1.5rem,2.6vw,2.25rem)] leading-[1.05] text-muted-foreground [writing-mode:vertical-rl]"
        >
          {sword.kanji}
        </p>
        <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
          <h2 id={`${id}-title`} className="brush text-[clamp(2.25rem,5vw,3.75rem)] leading-[1.05]">
            <Cut>{title}</Cut>
          </h2>
          <p className="label text-muted-foreground">
            {sword.name} · {note}
          </p>
        </div>
        <BladeStrip id={sword.id} className="mt-2" />
      </div>
      <div className="relative z-[1]">
        <div aria-hidden className="shoji">
          <span />
          <span />
        </div>
        {children}
      </div>
    </section>
  );
}

function Pending({ message, profile, blanks, resume = "/resume" }: { message: string; profile: Profile; blanks?: boolean; resume?: string }) {
  return (
    <div className="pt-6">
      {blanks && (
        // Blank plaques on their hooks: the wall is waiting for work, not missing it
        <div aria-hidden className="grid grid-cols-3 gap-[clamp(0.75rem,3vw,2rem)] pt-12">
          {[0, 1, 2].map((i) => (
            <div key={i} className="hinoki-blank relative aspect-[4/5]">
              <Cord />
            </div>
          ))}
        </div>
      )}
      <div className="max-w-[60ch] py-12">
        <p className="text-lg">{message} Meanwhile, the resume covers the same work.</p>
        <div className="mt-6 flex flex-wrap gap-x-6">
          <a href={resume} target="_blank" rel="noopener" className="inline-flex min-h-11 items-center gap-1 font-semibold underline underline-offset-4">
            Resume <ArrowUpRight size={16} aria-hidden />
          </a>
          <a href={profile.github} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-1 font-semibold underline underline-offset-4">
            GitHub <ArrowUpRight size={16} aria-hidden />
          </a>
        </div>
      </div>
    </div>
  );
}

export default function Work({ specimens, profile }: { specimens: Specimen[] | null; profile: Profile }) {
  const fullstack = specimens?.filter((s) => s.side === "fullstack") ?? [];
  const ai = specimens?.filter((s) => s.side === "ai") ?? [];
  const unavailable = "The project record couldn’t be loaded just now.";
  const [wado, kitetsu, enma] = swords;
  const first = fullstack.length + 1;
  const last = fullstack.length + shippedSites.length;

  return (
    <div id="work" className="shell space-y-[var(--section)] pb-[var(--section)] pt-[clamp(3.5rem,7vw,5.5rem)]">
      <SwordWall sword={wado} title="Full-stack development" note={`${projects(fullstack.length)} · client & production work`}>
        {fullstack.length > 0 ? (
          <SpecimenList specimens={fullstack} priority />
        ) : (
          <Pending message={specimens ? "Projects are being written up." : unavailable} profile={profile} />
        )}
      </SwordWall>

      <SwordWall
        sword={kitetsu}
        title="Live client sites"
        note={`No. ${String(first).padStart(2, "0")}–${String(last).padStart(2, "0")} · Next.js`}
      >
        <ShippedIndex startAt={first} />
      </SwordWall>

      <SwordWall sword={enma} title="AI engineering" note={ai.length ? `${projects(ai.length)} · RAG pipelines & LLM agents` : "In training"}>
        {ai.length > 0 ? (
          <SpecimenList specimens={ai} fill />
        ) : (
          <Pending message={specimens ? "AI projects are being written up." : unavailable} profile={profile} blanks resume="/resume?role=genai" />
        )}
      </SwordWall>
    </div>
  );
}
