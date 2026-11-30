import CtaBand from "@/src/components/CtaBand";
import InfoCard from "@/src/components/InfoCard";
import PageHero from "@/src/components/PageHero";
import Section, { SectionHead } from "@/src/components/Section";
import { headerCta } from "@/src/components/site-links";
import { hrefForUseCase, useCases } from "@/src/content/use-cases";
import { pageMetadata } from "@/src/seo";

export const metadata = pageMetadata({
  title: "AI agent use cases",
  description:
    "Tasks an AI agent can take off your team: invoice processing, shared-inbox triage and data entry from PDFs. See each workflow before and after.",
  path: "/use-cases",
});

export default function UseCasesPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Use cases", href: "/use-cases" }]}
        eyebrow="Use cases"
        title="Tasks an agent can take off your team."
        sub="Each of these starts as one workflow: measured before we build, in production in weeks, with a person reviewing only the exceptions."
        primary={headerCta}
      />

      <Section labelledBy="use-cases-title">
        <SectionHead id="use-cases-title" eyebrow="Common first agents" title="Start with the task that eats the most hours." />
        <div className="grid grid-cols-1 gap-space-6 min-[901px]:grid-cols-3">
          {useCases.map((useCase) => (
            <InfoCard
              key={useCase.slug}
              title={useCase.title}
              body={useCase.body}
              href={hrefForUseCase(useCase.slug)}
            />
          ))}
        </div>
      </Section>

      <CtaBand />
    </>
  );
}
