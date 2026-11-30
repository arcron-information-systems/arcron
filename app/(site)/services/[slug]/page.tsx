import { notFound } from "next/navigation";
import CaseStudyCard from "@/src/components/CaseStudyCard";
import CtaBand from "@/src/components/CtaBand";
import EngagementSteps from "@/src/components/EngagementSteps";
import FaqList from "@/src/components/FaqList";
import InfoCard from "@/src/components/InfoCard";
import PageHero from "@/src/components/PageHero";
import PointList from "@/src/components/PointList";
import Section, { alternateTones, SectionHead } from "@/src/components/Section";
import WorkflowDemo from "@/src/components/WorkflowDemo";
import { headerCta } from "@/src/components/site-links";
import { standards } from "@/src/content/engagement";
import { getService, services } from "@/src/content/services";
import { hrefForUseCase, useCases } from "@/src/content/use-cases";
import { caseStudies, caseStudyHref } from "@/src/content/work";
import { faqJsonLd, JsonLd, pageMetadata, serviceJsonLd } from "@/src/seo";
import { siteShortName } from "@/src/site";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) return {};
  return pageMetadata({
    fullTitle: `${service.metaTitle} | ${siteShortName}`,
    description: service.description,
    path: `/services/${service.slug}`,
  });
}

const grid3 = "grid grid-cols-1 gap-space-6 min-[901px]:grid-cols-3";

export default async function ServicePage({ params }: Props) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();

  const tone = alternateTones();
  const related = caseStudies.filter((study) =>
    service.workSlugs.includes(study.slug),
  );
  const relatedUseCases = useCases.filter((useCase) =>
    service.useCaseSlugs.includes(useCase.slug),
  );
  const demo = relatedUseCases[0];

  return (
    <>
      <JsonLd
        data={serviceJsonLd({
          name: service.title,
          serviceType: service.serviceType,
          description: service.description,
          path: `/services/${service.slug}`,
        })}
      />
      <JsonLd data={faqJsonLd(service.faqs)} />
      <PageHero
        crumbs={[
          { label: "Services", href: "/services" },
          { label: service.title, href: `/services/${service.slug}` },
        ]}
        eyebrow={service.eyebrow}
        title={service.h1}
        sub={service.sub}
        primary={headerCta}
        secondary={{ label: "How engagements work", href: "#engagement" }}
      />

      <Section tone={tone()} labelledBy="work-title">
        <SectionHead
          id="work-title"
          eyebrow="What we build"
          title={service.problem.title}
          intro={service.problem.intro}
        />
        <div className={grid3}>
          {service.work.map((item) => (
            <InfoCard key={item.title} {...item} />
          ))}
        </div>
      </Section>

      {demo && (
        <Section tone={tone()} labelledBy="demo-title">
          <SectionHead
            id="demo-title"
            eyebrow="What an agent does"
            title="One workflow, before and after."
            intro={demo.intro}
          />
          <WorkflowDemo before={demo.before} after={demo.after} note={demo.note} />
        </Section>
      )}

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
            title={service.headings.work ?? "Recent work."}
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

      <Section tone={tone()} labelledBy="stack-title">
        <SectionHead id="stack-title" eyebrow="Stack" title={service.headings.stack} />
        <dl className={grid3}>
          {service.stackGroups.map((group) => (
            <div
              key={group.label}
              className="flex flex-col gap-space-3 border-0 border-t border-solid border-line pt-space-4"
            >
              <dt className="font-mono text-eyebrow uppercase text-ink-muted">
                {group.label}
              </dt>
              <dd>
                <ul className="flex flex-wrap gap-space-2">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="rounded-sm border border-solid border-line bg-surface-raised px-space-2 py-[4px] font-mono text-[13px] leading-[20px] text-ink"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section tone={tone()} id="engagement" labelledBy="engagement-title">
        <SectionHead
          id="engagement-title"
          eyebrow="How we work"
          title={
            service.slug === "ai-agents"
              ? "Start with one workflow."
              : "A written plan before we build."
          }
        />
        <EngagementSteps steps={service.steps} />
        <div className="mt-space-12">
          <PointList items={standards} columns={4} />
        </div>
      </Section>

      <Section tone={tone()} labelledBy="faq-title">
        <SectionHead id="faq-title" eyebrow="Questions" title={service.headings.faq} />
        <FaqList items={service.faqs} />
      </Section>

      <CtaBand />
    </>
  );
}
