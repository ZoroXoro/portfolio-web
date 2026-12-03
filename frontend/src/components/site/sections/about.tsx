import Image from "next/image";
import Cut from "../dojo/cut";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { about, site } from "@/data/site";
import Attest from "../attest";
import SectionArt from "../section-art";

export default function About({ certificateCount }: { certificateCount: number | null }) {
  return (
    <section id="about" aria-labelledby="about-title" className="shell relative scroll-mt-16 py-[var(--section)]">
      <SectionArt section="about" className="top-24 lg:-mr-40" />
      <div className="relative z-[1] grid gap-x-6 gap-y-12 lg:grid-cols-12">
        <figure className="max-w-sm lg:col-span-4">
          <div className="relative aspect-[4/5] overflow-hidden border border-foreground/85">
            <Image
              src="/profile.jpeg"
              alt={`Portrait of ${site.legalName}`}
              fill
              sizes="(min-width: 1024px) 380px, 90vw"
              className="object-cover grayscale contrast-[1.05]"
            />
          </div>
          <figcaption className="label mt-3 text-muted-foreground">
            {site.legalName}, who builds as {site.brand}
          </figcaption>
        </figure>

        <div className="lg:col-span-7 lg:col-start-6">
          <h2 id="about-title" className="brush border-t border-rule pt-5 text-[clamp(2rem,4.2vw,3.25rem)] leading-[1.05]">
            <Cut>How I work</Cut>
          </h2>
          <div className="mt-6 max-w-[62ch] space-y-5 text-[1.1875rem] leading-[1.6]">
            {about.approach.map((p) => (
              <p key={p.slice(0, 24)}>{p}</p>
            ))}
          </div>
          <h3 className="label mt-12 text-muted-foreground">Experience</h3>
          <ol className="mt-3 border-t border-rule">
            {about.experience.map((e) => (
              <li key={e.company} className="grid gap-x-6 gap-y-1 border-b border-border py-5 sm:grid-cols-[11rem_minmax(0,1fr)]">
                <p className="tabular-nums text-muted-foreground">
                  {e.period}
                  {e.current && <span className="label ml-2 text-seal">Now</span>}
                </p>
                <div>
                  <p className="wide text-lg font-bold leading-snug">{e.role}</p>
                  <p className="text-muted-foreground">
                    {e.company} · {e.location}
                  </p>
                  <ul className="mt-3 list-disc space-y-1.5 pl-5 marker:text-muted-foreground">
                    {e.points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                </div>
              </li>
            ))}
          </ol>
          <Attest
            className="mt-10"
            rows={about.record.map((r) => ({
              label: r.label,
              value: (
                <span className="flex flex-wrap justify-between gap-x-4">
                  <span>{r.value}</span>
                  {r.meta && <span className="text-muted-foreground">{r.meta}</span>}
                </span>
              ),
            }))}
          />
          <Link href="/certificates" className="group mt-6 inline-flex min-h-11 items-center gap-2 font-semibold">
            {certificateCount ? `${certificateCount} certificates` : "Certificates"}
            <ArrowRight size={16} aria-hidden className="transition-transform duration-200 group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </section>
  );
}
