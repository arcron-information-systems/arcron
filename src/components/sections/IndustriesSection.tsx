import { industries, Industry, industryHref } from "@/src/content/industries";
import InfoCard from "../InfoCard";
import Section, { SectionCopy, SectionHead } from "../Section";
import { cardGrid } from "../styles";

export default function IndustriesSection({
  id = "industries",
  tone = "surface",
  eyebrow = "Who we work with",
  title = "Built for teams that run on operations.",
  intro,
  items = industries,
}: SectionCopy & { items?: Industry[] }) {
  return (
    <Section id={id} tone={tone} labelledBy={`${id}-title`}>
      <SectionHead id={`${id}-title`} eyebrow={eyebrow} title={title} intro={intro} />
      <div className={cardGrid}>
        {items.map((industry) => (
          <InfoCard
            key={industry.slug}
            title={industry.title}
            body={industry.body}
            meta={industry.meta}
            href={industryHref(industry.slug)}
          />
        ))}
      </div>
    </Section>
  );
}
