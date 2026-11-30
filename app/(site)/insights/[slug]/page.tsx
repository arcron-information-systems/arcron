import { notFound } from "next/navigation";
import CtaBand from "@/src/components/CtaBand";
import InfoCard from "@/src/components/InfoCard";
import PageHero from "@/src/components/PageHero";
import Section, { SectionHead } from "@/src/components/Section";
import { prose } from "@/src/components/styles";
import { formatDate, getInsight, insights } from "@/src/content/insights";
import { getService, serviceHref } from "@/src/content/services";
import { getUseCase, hrefForUseCase } from "@/src/content/use-cases";
import { absoluteUrl, JsonLd, ogImage, pageMetadata } from "@/src/seo";
import { siteName, siteUrl } from "@/src/site";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return insights.map((insight) => ({ slug: insight.slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const insight = getInsight(slug);
  if (!insight) return {};
  return pageMetadata({
    title: insight.title,
    description: insight.description,
    path: `/insights/${insight.slug}`,
    type: "article",
  });
}

export default async function InsightPage({ params }: Props) {
  const { slug } = await params;
  const insight = getInsight(slug);
  if (!insight) notFound();

  const path = `/insights/${insight.slug}`;
  const service = getService(insight.serviceSlug);
  const useCase = insight.useCaseSlug ? getUseCase(insight.useCaseSlug) : undefined;

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: insight.title,
    description: insight.description,
    datePublished: insight.published,
    dateModified: insight.updated ?? insight.published,
    image: absoluteUrl(ogImage.url),
    mainEntityOfPage: absoluteUrl(path),
    author: { "@type": "Organization", name: siteName, url: siteUrl },
    publisher: {
      "@type": "Organization",
      name: siteName,
      logo: { "@type": "ImageObject", url: `${siteUrl}/images/arcronlogogreen.png` },
    },
  };

  return (
    <>
      <JsonLd data={articleJsonLd} />
      <PageHero
        crumbs={[
          { label: "Insights", href: "/insights" },
          { label: insight.title, href: path },
        ]}
        eyebrow={insight.topic}
        title={insight.title}
      />

      <Section>
        <article className="flex flex-col gap-space-8">
          <p className="font-mono text-eyebrow uppercase text-ink-muted">
            Arcron ·{" "}
            <time dateTime={insight.published}>{formatDate(insight.published)}</time>
          </p>
          <div className={prose}>{insight.body}</div>
        </article>
      </Section>

      <Section tone="sunken" labelledBy="related-title">
        <SectionHead id="related-title" eyebrow="Related" title="Where to go next." />
        <div className="grid grid-cols-1 gap-space-6 min-[761px]:grid-cols-2">
          {service && (
            <InfoCard
              title={service.title}
              body={service.outcome}
              meta="Service"
              href={serviceHref(service.slug)}
            />
          )}
          {useCase && (
            <InfoCard
              title={useCase.title}
              body={useCase.body}
              meta="Use case"
              href={hrefForUseCase(useCase.slug)}
            />
          )}
        </div>
      </Section>

      <CtaBand />
    </>
  );
}
