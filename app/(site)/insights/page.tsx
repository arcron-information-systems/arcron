import Link from "next/link";
import CtaBand from "@/src/components/CtaBand";
import PageHero from "@/src/components/PageHero";
import Section from "@/src/components/Section";
import { cardClass, linkedCardClass, stretchedLink } from "@/src/components/ServiceCard";
import { formatDate, insightHref, insights } from "@/src/content/insights";
import { pageMetadata } from "@/src/seo";

export const metadata = pageMetadata({
  title: "Insights",
  description:
    "Plain answers to the questions owners and IT leaders ask about AI agents, data platforms and custom software.",
  path: "/insights",
});

export default function InsightsPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Insights", href: "/insights" }]}
        eyebrow="Insights"
        title="Plain answers about AI and software."
        sub="Short articles on the questions owners and IT leaders ask us, such as where AI fits first and how to keep client data safe."
      />

      <Section labelledBy="articles-title">
        <h2 id="articles-title" className="sr-only">
          Articles
        </h2>
        <ul className="grid grid-cols-1 gap-space-6 min-[761px]:grid-cols-2">
          {insights.map((insight) => (
            <li key={insight.slug} className="flex">
              <article className={`${cardClass} ${linkedCardClass} w-full p-space-8`}>
                <span className="font-mono text-eyebrow uppercase text-ink-muted">
                  {insight.topic} ·{" "}
                  <time dateTime={insight.published}>
                    {formatDate(insight.published)}
                  </time>
                </span>
                <h3 className="text-heading-md">
                  <Link href={insightHref(insight.slug)} className={stretchedLink}>
                    {insight.title}
                  </Link>
                </h3>
                <p className="text-body-sm text-ink-muted">{insight.description}</p>
              </article>
            </li>
          ))}
        </ul>
      </Section>

      <CtaBand />
    </>
  );
}
