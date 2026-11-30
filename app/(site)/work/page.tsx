import CaseStudyCard from "@/src/components/CaseStudyCard";
import CtaBand from "@/src/components/CtaBand";
import PageHero from "@/src/components/PageHero";
import Section from "@/src/components/Section";
import ClientLogosSection from "@/src/components/sections/ClientLogosSection";
import { notFound } from "next/navigation";
import {
  caseStudies,
  caseStudiesPublished,
  caseStudyHref,
} from "@/src/content/work";
import { pageMetadata } from "@/src/seo";

// No title or description while the page is unpublished, so the 404 it
// returns carries nothing about the work.
export const metadata = caseStudiesPublished
  ? pageMetadata({
      title: "Work and case studies",
      description:
        "Arcron case studies: platforms and applications we built and still support for an electric utility and a construction finance firm.",
      path: "/work",
    })
  : {};

export default function WorkPage() {
  if (!caseStudiesPublished) notFound();

  return (
    <>
      <PageHero
        crumbs={[{ label: "Work", href: "/work" }]}
        eyebrow="Work"
        title="Recent work."
        sub="Platforms and applications we built and still support for a utility and a construction finance firm."
      />
      <ClientLogosSection />

      <Section labelledBy="case-studies-title">
        <h2 id="case-studies-title" className="sr-only">
          Case studies
        </h2>
        <div className="flex flex-col gap-space-6">
          {caseStudies.map((study) => (
            <CaseStudyCard
              key={study.slug}
              client={study.client}
              title={study.title}
              summary={study.summary}
              tags={study.tags}
              metric={study.metric}
              href={caseStudyHref(study.slug)}
            />
          ))}
        </div>
      </Section>

      <CtaBand
        title="Want results like these for your team?"
        intro="Tell us what your team can't get to. We reply within one business day."
      />
    </>
  );
}
