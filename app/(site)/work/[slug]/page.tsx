import { notFound } from "next/navigation";
import CtaBand from "@/src/components/CtaBand";
import DashList from "@/src/components/DashList";
import InfoCard from "@/src/components/InfoCard";
import PageHero from "@/src/components/PageHero";
import Section, { SectionHead } from "@/src/components/Section";
import { getService, serviceHref } from "@/src/content/services";
import { caseStudies, getCaseStudy } from "@/src/content/work";
import { pageMetadata } from "@/src/seo";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return caseStudies.map((study) => ({ slug: study.slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  if (!study) return {};
  return pageMetadata({
    title: study.title,
    description: study.description,
    path: `/work/${study.slug}`,
  });
}

function Block({
  id,
  title,
  children,
}: {
  id: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section
      aria-labelledby={id}
      className="grid grid-cols-1 gap-space-4 border-0 border-t border-solid border-line pt-space-6 min-[861px]:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] min-[861px]:gap-space-8"
    >
      <h2 id={id} className="text-heading-md">
        {title}
      </h2>
      <div className="flex max-w-measure flex-col gap-space-4">{children}</div>
    </section>
  );
}

export default async function CaseStudyPage({ params }: Props) {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  if (!study) notFound();

  const services = study.serviceSlugs
    .map((slug) => getService(slug))
    .filter((service): service is NonNullable<typeof service> => !!service);

  return (
    <>
      <PageHero
        crumbs={[
          { label: "Work", href: "/work" },
          { label: study.title, href: `/work/${study.slug}` },
        ]}
        eyebrow={study.client}
        title={study.title}
        sub={study.summary}
        facts={[
          { label: "Client", value: study.client },
          { label: "Industry", value: study.industry },
          {
            label: "Services",
            value: services.map((service) => service.title).join(", "),
          },
          { label: "Stack", value: study.stack.join(" · ") },
          // A metric describes what was built (a forecast window, a tenant
          // count), so it isn't labelled as a result.
          ...(study.metric
            ? [{ label: "Key figure", value: `${study.metric.value} ${study.metric.label}` }]
            : []),
        ]}
      />

      <Section>
        <div className="flex flex-col gap-space-12">
          <Block id="problem-title" title="The problem">
            {study.problem.map((paragraph) => (
              <p key={paragraph} className="text-body text-ink">
                {paragraph}
              </p>
            ))}
          </Block>
          <Block id="built-title" title="What we built">
            <DashList items={study.built} />
          </Block>
          <Block id="result-title" title="The result">
            {study.result.map((paragraph) => (
              <p key={paragraph} className="text-body text-ink">
                {paragraph}
              </p>
            ))}
          </Block>
        </div>
      </Section>

      <Section tone="sunken" labelledBy="services-title">
        <SectionHead id="services-title" eyebrow="Services" title="The services behind this work." />
        <div className="grid grid-cols-1 gap-space-6 min-[901px]:grid-cols-3">
          {services.map((service) => (
            <InfoCard
              key={service.slug}
              title={service.title}
              body={service.outcome}
              meta={service.stack.join(" · ")}
              href={serviceHref(service.slug)}
            />
          ))}
        </div>
      </Section>

      <CtaBand
        title="Have a project your team can't get to?"
        intro="Tell us what needs to be built. We reply within one business day."
      />
    </>
  );
}
