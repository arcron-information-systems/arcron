import { engagementSteps } from "@/src/content/engagement";
import EngagementSteps, { EngagementStep } from "../EngagementSteps";
import Section, { SectionCopy, SectionHead } from "../Section";

export default function HowWeWorkSection({
  id = "how-we-work",
  tone = "surface",
  eyebrow = "How we work",
  title = "Start with one problem.",
  intro = "From a free consult to a first build in production, one step at a time.",
  steps = engagementSteps,
}: SectionCopy & { steps?: EngagementStep[] }) {
  return (
    <Section id={id} tone={tone} labelledBy={`${id}-title`}>
      <SectionHead id={`${id}-title`} eyebrow={eyebrow} title={title} intro={intro} />
      <EngagementSteps steps={steps} />
    </Section>
  );
}
