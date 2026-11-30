import Image from "next/image";
import CtaBand from "@/src/components/CtaBand";
import PageHero from "@/src/components/PageHero";
import PointList from "@/src/components/PointList";
import Section, { SectionHead } from "@/src/components/Section";
import GuaranteeSection from "@/src/components/sections/GuaranteeSection";
import HowWeWorkSection from "@/src/components/sections/HowWeWorkSection";
import { headerCta } from "@/src/components/site-links";
import { prose } from "@/src/components/styles";
import { security, standards } from "@/src/content/engagement";
import { pageMetadata } from "@/src/seo";

export const metadata = pageMetadata({
  // The full name is what people search for, so it replaces the "| Arcron"
  // suffix instead of repeating the brand.
  fullTitle: "About Arcron Information Systems | Denver, Colorado",
  description:
    "Arcron Information Systems is a Denver software firm building AI agents, custom applications and data platforms for companies without a software team.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "About", href: "/about" }]}
        eyebrow="About Arcron"
        title="A senior engineering firm for companies without a software team."
        sub="Arcron Information Systems is based in Denver, Colorado. We design, build and run AI agents and custom software, plus the websites and data work around them, for growing firms and for the utilities and financial companies whose teams are already at capacity."
        primary={headerCta}
      />

      <Section labelledBy="story-title">
        <SectionHead
          id="story-title"
          eyebrow="Our story"
          title="Why Arcron exists."
        />
        <div className={prose}>
          <p>
            Most companies we meet have the same problem. The business is
            growing, the work is still manual, and nobody inside has the time or
            the skills to build what would fix it. Small firms have no engineers
            at all. Large ones have IT teams that are fully booked keeping
            today&apos;s systems running.
          </p>
          <p>
            Arcron started by building data platforms and applications for an
            electric utility and a construction finance firm, and both are still
            clients. The same skills now go into AI agents and custom software
            for operations-heavy businesses: the inbox someone sorts by hand,
            the invoices retyped from PDFs, the spreadsheet that quietly became
            the system the business runs on.
          </p>
          <p>
            We work the same way for both: start with one problem, measure it,
            build it in your accounts, and keep it running.
          </p>
          <p className="text-body-sm text-ink-muted">
            The name Arcron comes from two Greek words: archē, a beginning, and
            apeiron, that which is boundless. Arcron: begin boundlessly.
          </p>
        </div>
      </Section>

      <Section tone="sunken" labelledBy="standards-title">
        <SectionHead
          id="standards-title"
          eyebrow="Our standards"
          title="Four standards on every project."
        />
        <PointList items={standards} columns={4} />
      </Section>

      <HowWeWorkSection tone="surface" />
      {/* The standards above already cover how we deliver, so this page shows
          only the security group. */}
      <GuaranteeSection
        tone="sunken"
        groups={[{ title: "Security", items: security, columns: 4 }]}
      />

      <Section labelledBy="leadership-title">
        <SectionHead
          id="leadership-title"
          eyebrow="Leadership"
          title="Who leads the work."
        />
        <article className="grid grid-cols-1 gap-space-8 rounded-lg border border-solid border-line bg-surface-raised p-space-6 min-[721px]:grid-cols-[200px_minmax(0,1fr)] min-[721px]:p-space-8">
          <Image
            src="/images/alan-hunt.jpg"
            alt="Alan Hunt"
            width={600}
            height={750}
            className="aspect-[4/5] h-auto w-[160px] rounded-md border border-solid border-line object-cover min-[721px]:w-full"
          />
          <div className="flex max-w-measure flex-col gap-space-3">
            <h3 className="text-heading-md">Alan Hunt</h3>
            <span className="font-mono text-eyebrow uppercase text-ink-muted">
              Founder &amp; Principal
            </span>
            <p className="text-body text-ink">
              Based in Denver, Alan founded Arcron in 2023 and leads its
              engagements. Before Arcron, he implemented AI and software at
              multiple Fortune 500 companies in different industries. Outside
              work, he plays volleyball and disc golf, talks to his cat, and
              spends time in the mountains.
            </p>
            {/* The four standards, worded as in `standards` in
                src/content/engagement.ts. */}
            <p className="text-body text-ink-muted">
              He sets the four standards every Arcron project follows: measured
              baselines, measured results; clear, frequent communication; senior
              engineers on every build; and full ownership, documented handoffs.
            </p>
          </div>
        </article>
      </Section>

      <CtaBand />
    </>
  );
}
