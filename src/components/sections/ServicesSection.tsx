import { Service, serviceHref, services } from "@/src/content/services";
import Section, { SectionCopy, SectionHead } from "../Section";
import ServiceCard from "../ServiceCard";
import { cardGrid } from "../styles";

// Four cards read better two by two than as a row of three and an orphan.
const pairGrid = "grid grid-cols-1 gap-space-6 min-[761px]:grid-cols-2";

export default function ServicesSection({
  id = "services",
  tone = "surface",
  eyebrow = "Services",
  title = "What we build.",
  intro,
  note,
  items = services,
}: SectionCopy & { items?: Service[]; note?: string }) {
  return (
    <Section id={id} tone={tone} labelledBy={`${id}-title`}>
      <SectionHead id={`${id}-title`} eyebrow={eyebrow} title={title} intro={intro} />
      <div className={items.length % 3 === 0 ? cardGrid : pairGrid}>
        {items.map((service, index) => (
          <ServiceCard
            key={service.slug}
            index={index + 1}
            href={serviceHref(service.slug)}
            title={service.title}
            outcome={service.outcome}
            examples={service.examples}
            stack={service.stack}
          />
        ))}
      </div>
      {note && (
        <p className="mt-space-8 max-w-measure text-body text-ink-muted">{note}</p>
      )}
    </Section>
  );
}
