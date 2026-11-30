import { notFound } from "next/navigation";
import CaseStudyCard from "@/src/components/CaseStudyCard";
import CtaBand from "@/src/components/CtaBand";
import EngagementSteps from "@/src/components/EngagementSteps";
import FaqList from "@/src/components/FaqList";
import InfoCard from "@/src/components/InfoCard";
import PageHero from "@/src/components/PageHero";
import Section, { alternateTones, SectionHead } from "@/src/components/Section";
import GuaranteeSection from "@/src/components/sections/GuaranteeSection";
import { headerCta } from "@/src/components/site-links";
import { getIndustry, industries } from "@/src/content/industries";
import { getService, serviceHref } from "@/src/content/services";
import { hrefForUseCase, useCases } from "@/src/content/use-cases";
import { caseStudies, caseStudyHref } from "@/src/content/work";
import { faqJsonLd, JsonLd, pageMetadata } from "@/src/seo";
import { siteShortName } from "@/src/site";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return industries.map((industry) => ({ slug: industry.slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const industry = getIndustry(slug);
  if (!industry) return {};
  return pageMetadata({
    fullTitle: `${industry.metaTitle} | ${siteShortName}`,
    description: industry.description,
    path: `/industries/${industry.slug}`,
  });
}

const grid3 = "grid grid-cols-1 gap-space-6 min-[901px]:grid-cols-3";

export default async function IndustryPage({ params }: Props) {
  const { slug } = await params;
  const industry = getIndustry(slug);
  if (!industry) notFound();

  const tone = alternateTones();
  const leadService = getService(industry.serviceSlugs[0]);
  const relatedServices = industry.serviceSlugs
    .map((slug) => getService(slug))
    .filter((service): service is NonNullable<typeof service> => !!service);
  const related = caseStudies.filter((study) =>
    industry.workSlugs.includes(study.slug),
  );
  const relatedUseCases = useCases.filter((useCase) =>
    industry.useCaseSlugs.includes(useCase.slug),
  );

  return (
    <>
      <JsonLd data={faqJsonLd(industry.faqs)} />
      <PageHero
        crumbs={[
          { label: "Industries", href: "/industries" },
          { label: industry.title, href: `/industries/${industry.slug}` },
        ]}
        eyebrow={industry.title}
        title={industry.h1}
        sub={industry.sub}
        primary={headerCta}
        facts={[
          { label: industry.metaLabel ?? "Typical work", value: industry.meta },
          {
            label: "Services",
            value: relatedServices.map((service) => service.title).join(" · "),
          },
        ]}
      />

      <Section tone={tone()} labelledBy="problems-title">
        <SectionHead
          id="problems-title"
          eyebrow="The problem"
          title={industry.headings.problems}
        />
        <div className={grid3}>
          {industry.problems.map((problem) => (
            <InfoCard key={problem.title} {...problem} />
          ))}
        </div>
      </Section>

      <Section tone={tone()} labelledBy="builds-title">
        <SectionHead
          id="builds-title"
          eyebrow="What we build"
          title={industry.headings.builds}
        />
        <div className={grid3}>
          {industry.builds.map((build) => (
            <InfoCard key={build.title} {...build} />
          ))}
        </div>
      </Section>

      {relatedUseCases.length > 0 && (
        <Section tone={tone()} labelledBy="use-cases-title">
          <SectionHead
            id="use-cases-title"
            eyebrow="Use cases"
            title="AI agents to start with."
          />
          <div className={grid3}>
            {relatedUseCases.map((useCase) => (
              <InfoCard
                key={useCase.slug}
                title={useCase.title}
                body={useCase.body}
                href={hrefForUseCase(useCase.slug)}
              />
            ))}
          </div>
        </Section>
      )}

      {related.length > 0 && (
        <Section tone={tone()} labelledBy="related-work-title">
          <SectionHead
            id="related-work-title"
            eyebrow="Work"
            title={industry.headings.work ?? "Recent work."}
          />
          <div className="flex flex-col gap-space-6">
            {related.map((study) => (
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
      )}

      <Section tone={tone()} labelledBy="services-title">
        <SectionHead
          id="services-title"
          eyebrow="Services"
          title={industry.headings.services}
        />
        <div className={grid3}>
          {relatedServices.map((service) => (
            <InfoCard
              key={service.slug}
              title={service.title}
              body={industry.serviceNotes?.[service.slug] ?? service.outcome}
              meta={service.stack.join(" · ")}
              href={serviceHref(service.slug)}
            />
          ))}
        </div>
      </Section>

      {leadService && (
        <Section tone={tone()} labelledBy="engagement-title">
          <SectionHead
            id="engagement-title"
            eyebrow="How we work"
            title="A low-risk first step."
          />
          <EngagementSteps steps={industry.steps ?? leadService.steps} />
        </Section>
      )}

      <GuaranteeSection tone={tone()} />

      <Section tone={tone()} labelledBy="faq-title">
        <SectionHead
          id="faq-title"
          eyebrow="Questions"
          title={industry.headings.faq}
        />
        <FaqList items={industry.faqs} />
      </Section>

      <CtaBand />
    </>
  );
}
