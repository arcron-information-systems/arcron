import { getUseCase, UseCase } from "@/src/content/use-cases";
import Section, { SectionCopy, SectionHead } from "../Section";
import WorkflowDemo from "../WorkflowDemo";

export default function WorkflowSection({
  id = "workflow",
  tone = "surface",
  eyebrow = "What an agent does",
  title = "One workflow, before and after.",
  intro,
  useCase = getUseCase("invoice-processing")!,
}: SectionCopy & { useCase?: UseCase }) {
  return (
    <Section id={id} tone={tone} labelledBy={`${id}-title`}>
      <SectionHead
        id={`${id}-title`}
        eyebrow={eyebrow}
        title={title}
        intro={intro ?? useCase.intro}
      />
      <WorkflowDemo before={useCase.before} after={useCase.after} note={useCase.note} />
    </Section>
  );
}
