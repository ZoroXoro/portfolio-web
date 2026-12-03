import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { shippedSites, type ShippedSite } from "@/data/shipped-sites";
import Seal from "./seal";
import ShippedRing from "./shipped-ring";
import { Cord, Num } from "./specimen";

function breakAtDots(host: string) {
  return host.split(".").map((part, i) => (
    <span key={i}>
      {i > 0 && <wbr />}
      {i > 0 ? "." : ""}
      {part}
    </span>
  ));
}

/** One name plaque: screenshot, number, name, summary and the live link. */
export function SiteCard({ site, n, sizes }: { site: ShippedSite; n: number; sizes: string }) {
  const host = new URL(site.url).hostname.replace(/^www\./, "");
  return (
    <>
      <Cord />
      <a href={site.url} target="_blank" rel="noopener noreferrer" className="group flex h-full flex-col p-3.5">
        <span className="block overflow-hidden border border-foreground/85 bg-card transition-[border-color] duration-200 group-hover:border-foreground">
          <Image
            src={`/work/sites/${site.slug}.jpg`}
            alt={`Screenshot of the ${site.name} website`}
            width={1200}
            height={750}
            sizes={sizes}
            className="block h-auto w-full transition-transform duration-500 ease-[var(--ease-out)] group-hover:scale-[1.02]"
          />
        </span>
        <span className="wide mt-4 block text-lg font-bold leading-tight group-hover:underline">
          <Num n={String(n).padStart(2, "0")} />
          {site.name}
        </span>
        <span className="mt-1.5 block text-[0.9375rem] leading-snug text-muted-foreground">{site.summary}</span>
        <span className="mt-auto flex min-h-8 max-w-full items-center gap-2 pt-3 text-[0.9375rem] font-semibold">
          <Seal size={16} />
          <span className="min-w-0 underline underline-offset-4 group-hover:no-underline">{breakAtDots(host)}</span>
          <ArrowUpRight size={15} aria-hidden />
          <span className="sr-only">(opens in a new tab)</span>
        </span>
      </a>
    </>
  );
}

/** Live client sites, numbered on from the admin projects: a turning ring, or a still board for reduced motion. */
export default function ShippedIndex({ startAt }: { startAt: number }) {
  return (
    <>
      <div className="motion-reduce:hidden">
        <ShippedRing
          cards={shippedSites.map((site, i) => (
            <SiteCard key={site.slug} site={site} n={startAt + i} sizes="(min-width: 1024px) 300px, 240px" />
          ))}
        />
      </div>
      <ul className="hidden grid-cols-1 gap-x-6 gap-y-20 pt-16 motion-reduce:grid min-[480px]:grid-cols-2 lg:grid-cols-4">
        {shippedSites.map((site, i) => (
          <li key={site.slug} className="hinoki relative">
            <SiteCard site={site} n={startAt + i} sizes="(min-width: 1024px) 300px, (min-width: 480px) 45vw, 92vw" />
          </li>
        ))}
      </ul>
    </>
  );
}
