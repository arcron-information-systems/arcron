import { guarantee, security, standards } from "@/src/content/engagement";
import PointList, { Point } from "../PointList";
import Section, { SectionCopy, SectionHead } from "../Section";

export type PointGroup = { title: string; items: Point[]; columns?: 3 | 4 };

const defaultGroups: PointGroup[] = [
  { title: "How we deliver", items: standards, columns: 4 },
  { title: "Security", items: security, columns: 4 },
];

export default function GuaranteeSection({
  id = "guarantee",
  tone = "sunken",
  eyebrow = "Guarantee and security",
  title = "Built to work, in your accounts.",
  intro = guarantee,
  groups = defaultGroups,
}: SectionCopy & { groups?: PointGroup[] }) {
  return (
    <Section id={id} tone={tone} labelledBy={`${id}-title`}>
      <SectionHead id={`${id}-title`} eyebrow={eyebrow} title={title} intro={intro} />
      <div className="flex flex-col gap-space-12">
        {groups.map((group) => (
          <div key={group.title} className="flex flex-col gap-space-4">
            <h3 className="font-mono text-eyebrow uppercase text-ink-muted">
              {group.title}
            </h3>
            <PointList items={group.items} heading="h4" columns={group.columns} />
          </div>
        ))}
      </div>
    </Section>
  );
}
