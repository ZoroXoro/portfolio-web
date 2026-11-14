import Hero from "@/components/site/sections/hero";
import Work, { projects } from "@/components/site/sections/work";
import Capabilities from "@/components/site/sections/capabilities";
import About from "@/components/site/sections/about";
import Contact from "@/components/site/sections/contact";
import { getCertificates, getProfile, getSpecimens } from "@/lib/portfolio";
import { shippedSites } from "@/data/shipped-sites";

export const revalidate = 300;

export default async function HomePage() {
  const [specimens, profile, certificates] = await Promise.all([getSpecimens(), getProfile(), getCertificates()]);
  const count = (side: "fullstack" | "ai") => specimens?.filter((s) => s.side === side).length ?? 0;
  const ai = count("ai");
  return (
    <>
      <Hero
        counts={{
          wado: specimens ? projects(count("fullstack")) : "on the wall below",
          kitetsu: `${shippedSites.length} sites`,
          enma: ai ? projects(ai) : "in training",
        }}
      />
      <Work specimens={specimens} profile={profile} />
      <Capabilities specimens={specimens ?? []} />
      <About certificateCount={certificates?.length ?? null} />
      <Contact profile={profile} />
    </>
  );
}
