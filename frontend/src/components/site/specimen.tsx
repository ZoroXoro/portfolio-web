import { ArrowRight } from "lucide-react";
import type { Specimen as SpecimenData } from "@/lib/portfolio";
import { cn } from "@/lib/utils";
import Attest from "./attest";
import Outbound from "./outbound";
import Plate from "./plate";
import { TransitionLink } from "./transition-link";

/** Catalogue number set in the title line itself, muted and tabular. */
export function Num({ n }: { n: string }) {
  return (
    <span className="mr-[0.45em] font-medium tabular-nums text-muted-foreground">
      <span className="sr-only">Number </span>
      {n}
    </span>
  );
}

/** The hemp cord and nail a plaque hangs from. */
export function Cord() {
  return (
    <svg aria-hidden viewBox="0 0 100 40" preserveAspectRatio="none" className="pointer-events-none absolute inset-x-0 -top-10 h-10 w-full overflow-visible">
      <path d="M14 40 L50 3 L86 40" fill="none" stroke="#c9b98f" strokeWidth="2" vectorEffect="non-scaling-stroke" />
      <circle cx="50" cy="3" r="3.5" fill="#11110f" stroke="#c9b98f" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
    </svg>
  );
}

function rows(s: SpecimenData) {
  return [
    { label: "Role", value: s.role },
    { label: "For", value: s.company },
    { label: "Period", value: s.period },
    { label: "Stack", value: s.tech.join(", ") },
  ];
}

/** Live work hangs as a full signboard with its seal; work without a public link hangs as a pair of name plaques. */
export function FeatureSpecimen({ s, first }: { s: SpecimenData; first?: boolean }) {
  const detail = `/work/${s.slug}`;
  return (
    <article
      id={s.slug}
      className="hinoki relative mt-16 grid scroll-mt-28 gap-x-8 gap-y-7 p-[clamp(1rem,2.4vw,2rem)] lg:grid-cols-12"
    >
      <Cord />
      <TransitionLink href={detail} className="group block lg:col-span-7" aria-label={`${s.title}: read the project`}>
        <Plate
          specimen={s}
          priority={first}
          sizes="(min-width: 1280px) 820px, (min-width: 1024px) 66vw, 100vw"
          className="transition-[border-color] duration-200 group-hover:border-foreground"
        />
      </TransitionLink>

      <div className="flex flex-col lg:col-span-5">
        <h3 className="wide text-[clamp(1.5rem,2.4vw,2rem)] font-bold leading-[1.1] tracking-[-0.015em]">
          <TransitionLink href={detail} className="hover:underline">
            <Num n={s.number} />
            {s.title}
          </TransitionLink>
        </h3>
        {s.paragraphs[0] && <p className="mt-4 line-clamp-4 text-muted-foreground">{s.paragraphs[0]}</p>}
        <Attest rows={rows(s)} dense className="mt-6" />
        <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-1">
          {s.live && <Outbound link={s.live} sealed />}
          {s.secondary && <Outbound link={s.secondary} />}
        </div>
        <TransitionLink
          href={detail}
          className="group mt-auto inline-flex min-h-11 items-center gap-2 pt-6 font-semibold"
        >
          Read the project
          <ArrowRight size={16} aria-hidden className="transition-transform duration-200 group-hover:translate-x-1" />
        </TransitionLink>
      </div>
    </article>
  );
}

export function CompactSpecimen({ s }: { s: SpecimenData }) {
  const detail = `/work/${s.slug}`;
  return (
    <article id={s.slug} className="hinoki relative flex scroll-mt-28 flex-col p-[clamp(1rem,2.2vw,1.5rem)]">
      <Cord />
      <TransitionLink href={detail} className="group block" aria-label={`${s.title}: read the project`}>
        <Plate
          specimen={s}
          sizes="(min-width: 1024px) 600px, (min-width: 640px) 50vw, 100vw"
          className="transition-[border-color] duration-200 group-hover:border-foreground"
        />
      </TransitionLink>
      <h3 className="wide mt-6 text-[clamp(1.375rem,2vw,1.625rem)] font-bold leading-[1.15] tracking-[-0.01em]">
        <TransitionLink href={detail} className="hover:underline">
          <Num n={s.number} />
          {s.title}
        </TransitionLink>
      </h3>
      {s.paragraphs[0] && <p className="mt-3 line-clamp-3 text-muted-foreground">{s.paragraphs[0]}</p>}
      <Attest
        rows={[...rows(s), { label: "Status", value: s.secondary ? "" : "No public link" }]}
        dense
        className="mt-5"
      />
      {s.secondary && (
        <div className="mt-3">
          <Outbound link={s.secondary} />
        </div>
      )}
    </article>
  );
}

/** `priority` preloads the first plate; only the list nearest the top of the page should set it. */
/** `fill` hangs a blank plaque in an unpaired slot, so a sparse wall reads as waiting rather than empty. */
export function SpecimenList({ specimens, priority, fill }: { specimens: SpecimenData[]; priority?: boolean; fill?: boolean }) {
  const featured = specimens.filter((s) => s.live);
  const compact = specimens.filter((s) => !s.live);
  return (
    <>
      {featured.map((s, i) => (
        <FeatureSpecimen key={s.id} s={s} first={priority && i === 0} />
      ))}
      {compact.length > 0 && (
        <div className={cn("grid gap-x-8 gap-y-20 pt-16 sm:grid-cols-2")}>
          {compact.map((s) => (
            <CompactSpecimen key={s.id} s={s} />
          ))}
          {fill && compact.length % 2 === 1 && (
            <div aria-hidden className="hinoki-blank relative hidden sm:block">
              <Cord />
            </div>
          )}
        </div>
      )}
    </>
  );
}
