import { ArrowRight, ArrowUpRight } from "lucide-react";
import { facts, site, type SwordId } from "@/data/site";
import Attest from "../attest";
import Seal from "../seal";
import Cut from "../dojo/cut";
import SwordRack from "../dojo/rack";

// The two primary actions: ruled text, identical treatment, no fill
const action =
  "group inline-flex min-h-12 items-center gap-2 border-b-2 border-foreground pb-1 text-lg font-semibold transition-[border-color,color] duration-150 hover:border-seal";

export default function Hero({ counts }: { counts: Record<SwordId, string> }) {
  return (
    <section aria-labelledby="hero-mark" className="relative flex flex-col lg:min-h-svh">
      <div className="shell grid flex-1 content-center gap-x-10 gap-y-10 pb-12 pt-24 sm:pt-28 lg:grid-cols-12 lg:pb-10 lg:pt-24">
        <div className="lg:col-span-6">
          <h1 id="hero-mark">
            <span className="brush block text-[clamp(4.5rem,13vw,6rem)] leading-[0.95]">
              <Cut intro>{site.mark}</Cut>
            </span>
            <span className="sr-only">, full-stack web and app developer</span>
          </h1>
          <p className="wide mt-7 max-w-[26ch] text-[clamp(1.375rem,2.5vw,1.875rem)] font-medium leading-[1.22] tracking-[-0.01em]">
            {site.statement}
          </p>
          <div className="mt-10 flex flex-wrap gap-x-10 gap-y-4">
            <a href="#contact" className={action}>
              Get in touch
              <ArrowRight size={18} aria-hidden className="transition-transform duration-200 group-hover:translate-x-1" />
            </a>
            {[
              { href: "/resume", label: "Developer resume" },
              { href: "/resume?role=genai", label: "GenAI resume" },
            ].map((r) => (
              <a key={r.href} href={r.href} target="_blank" rel="noopener" className={action}>
                {r.label}
                <ArrowUpRight size={18} aria-hidden className="transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                <span className="sr-only">(PDF, opens in a new tab)</span>
              </a>
            ))}
          </div>
        </div>

        <div className="lg:col-span-6 lg:col-start-7 lg:row-span-2 lg:row-start-1 lg:self-center">
          <SwordRack counts={counts} />
        </div>

        <Attest
          dense
          className="max-w-md lg:col-span-6"
          rows={[
            ...facts,
            {
              label: "Status",
              value: (
                <span className="inline-flex items-center gap-2">
                  <Seal size={15} /> Available for roles &amp; projects
                </span>
              ),
            },
          ]}
        />
      </div>
      <div aria-hidden className="tatami h-8" />
    </section>
  );
}
