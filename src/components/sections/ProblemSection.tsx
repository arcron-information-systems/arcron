import { problems } from "@/src/content/problems";
import InfoCard from "../InfoCard";
import { Point } from "../PointList";
import Section, { SectionCopy, SectionHead } from "../Section";
import { cardGrid } from "../styles";

export default function ProblemSection({
  id = "problem",
  tone = "sunken",
  eyebrow = "The problem",
  title = "Your best people are fighting their software and doing work an agent should do.",
  intro = "The business is growing, the work is still manual, and nobody inside has the time or expertise to build and maintain what would fix it.",
  items = problems,
}: SectionCopy & { items?: Point[] }) {
  return (
    <Section id={id} tone={tone} labelledBy={`${id}-title`}>
      <SectionHead id={`${id}-title`} eyebrow={eyebrow} title={title} intro={intro} />
      <div className={cardGrid}>
        {items.map((item) => (
          <InfoCard key={item.title} {...item} />
        ))}
      </div>
    </Section>
  );
}
