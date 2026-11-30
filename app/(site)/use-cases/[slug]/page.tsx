import { notFound } from "next/navigation";
import CtaBand from "@/src/components/CtaBand";
import DashList from "@/src/components/DashList";
import FaqList from "@/src/components/FaqList";
import PageHero from "@/src/components/PageHero";
import Section, { SectionHead } from "@/src/components/Section";
import GuaranteeSection from "@/src/components/sections/GuaranteeSection";
import HowWeWorkSection from "@/src/components/sections/HowWeWorkSection";
import WorkflowSection from "@/src/components/sections/WorkflowSection";
import { headerCta } from "@/src/components/site-links";
import { agentSteps } from "@/src/content/engagement";
import { getUseCase, useCases } from "@/src/content/use-cases";
import { pageMetadata } from "@/src/seo";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return useCases.map((useCase) => ({ slug: useCase.slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const useCase = getUseCase(slug);
  if (!useCase) return {};
  return pageMetadata({
    title: useCase.title,
    description: useCase.description,
    path: `/use-cases/${useCase.slug}`,
  });
}

export default async function UseCasePage({ params }: Props) {
  const { slug } = await params;
  const useCase = getUseCase(slug);
  if (!useCase) notFound();

  return (
    <>
      <PageHero
        crumbs={[
          { label: "Use cases", href: "/use-cases" },
          { label: useCase.title, href: `/use-cases/${useCase.slug}` },
        ]}
        eyebrow="Use case"
        title={useCase.h1}
        sub={useCase.sub}
        primary={headerCta}
        secondary={{ label: "AI agents & automation", href: "/services/ai-agents" }}
      />

      <WorkflowSection tone="surface" eyebrow="Before and after" useCase={useCase} />

      <Section tone="sunken" labelledBy="scope-title">
        <SectionHead id="scope-title" eyebrow="Scope" title="What the agent touches, and what it doesn't." />
        <div className="grid grid-cols-1 gap-space-8 min-[761px]:grid-cols-2">
          <div className="flex flex-col gap-space-4 border-0 border-t border-solid border-line pt-space-4">
            <h3 className="text-heading-sm">What it connects to</h3>
            <DashList items={useCase.connects} />
          </div>
          <div className="flex flex-col gap-space-4 border-0 border-t border-solid border-line pt-space-4">
            <h3 className="text-heading-sm">What stays with a person</h3>
            <DashList items={useCase.person} />
          </div>
        </div>
      </Section>

      <GuaranteeSection tone="surface" />
      <HowWeWorkSection
        tone="sunken"
        title="Start with one workflow."
        intro="From a free consult to an agent in production, one step at a time. Each step is priced before it starts."
        steps={agentSteps}
      />

      <Section labelledBy="faq-title">
        <SectionHead id="faq-title" eyebrow="Questions" title="Common questions." />
        <FaqList items={useCase.faqs} />
      </Section>

      <CtaBand />
    </>
  );
}
