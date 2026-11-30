import CtaBand from "@/src/components/CtaBand";
import PageHero from "@/src/components/PageHero";
import IndustriesSection from "@/src/components/sections/IndustriesSection";
import { headerCta } from "@/src/components/site-links";
import { pageMetadata } from "@/src/seo";

export const metadata = pageMetadata({
  title: "Industries we work with",
  description:
    "Arcron works with operations-heavy businesses that have no software team, and with energy, utility and financial companies whose IT teams need senior capacity.",
  path: "/industries",
});

export default function IndustriesPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Industries", href: "/industries" }]}
        eyebrow="Industries"
        title="Built for teams that run on operations."
        sub="Operations-heavy businesses with no software team, and energy, utility and financial firms whose IT teams are already at capacity. Same bottleneck either way: the work that would make you more efficient never gets built."
        primary={headerCta}
      />
      <IndustriesSection title="Where we do our best work." />
      <CtaBand />
    </>
  );
}
