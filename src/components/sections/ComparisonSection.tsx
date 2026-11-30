import { comparisonOptions, comparisonRows } from "@/src/content/comparison";
import ComparisonTable, { ComparisonRow } from "../ComparisonTable";
import Section, { SectionCopy, SectionHead } from "../Section";

export default function ComparisonSection({
  id = "compare",
  tone = "sunken",
  eyebrow = "Your options",
  title = "You've thought about the other options.",
  intro,
  caption = "How Arcron compares with doing it yourself, hiring, or a large agency",
  options = comparisonOptions,
  rows = comparisonRows,
}: SectionCopy & { caption?: string; options?: string[]; rows?: ComparisonRow[] }) {
  return (
    <Section id={id} tone={tone} labelledBy={`${id}-title`}>
      <SectionHead id={`${id}-title`} eyebrow={eyebrow} title={title} intro={intro} />
      <ComparisonTable
        caption={caption}
        options={options}
        rows={rows}
      />
    </Section>
  );
}
