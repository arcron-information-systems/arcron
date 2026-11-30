import { Metadata } from "next";
import AgentRunCard from "@/src/components/AgentRunCard";
import Hero from "@/src/components/Hero";
import ClientLogosSection from "@/src/components/sections/ClientLogosSection";
import ContactSection from "@/src/components/sections/ContactSection";
import GuaranteeSection from "@/src/components/sections/GuaranteeSection";
import HowWeWorkSection from "@/src/components/sections/HowWeWorkSection";
import ProblemSection from "@/src/components/sections/ProblemSection";
import ServicesSection from "@/src/components/sections/ServicesSection";
import WorkflowSection from "@/src/components/sections/WorkflowSection";
import { headerCta } from "@/src/components/site-links";
import { invoiceRun } from "@/src/content/agent-runs";
import { getUseCase } from "@/src/content/use-cases";
import { JsonLd, socialMetadata } from "@/src/seo";
import { homeTitle, siteDescription, siteName, siteUrl } from "@/src/site";

export const metadata: Metadata = {
  title: { absolute: homeTitle },
  description: siteDescription,
  alternates: { canonical: "/" },
  ...socialMetadata({
    title: homeTitle,
    description: siteDescription,
    path: "/",
  }),
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${siteUrl}/#organization`,
      name: siteName,
      alternateName: "Arcron",
      url: siteUrl,
      logo: `${siteUrl}/images/arcronlogogreen.png`,
    },
    {
      "@type": "ProfessionalService",
      "@id": `${siteUrl}/#service`,
      name: siteName,
      url: siteUrl,
      description: siteDescription,
      parentOrganization: { "@id": `${siteUrl}/#organization` },
      address: {
        "@type": "PostalAddress",
        addressLocality: "Denver",
        addressRegion: "CO",
        addressCountry: "US",
      },
      areaServed: { "@type": "Country", name: "United States" },
      knowsAbout: [
        "AI agents",
        "Business process automation",
        "Custom software development",
        "AWS",
        "Website development",
        "Search engine optimization",
        "Data platforms",
      ],
    },
  ],
};

// The hero card already walks through an invoice, so this section shows a
// different workflow.
const inboxDemo = getUseCase("email-triage")!;

export default function HomePage() {
  return (
    <>
      <JsonLd data={jsonLd} />

      <Hero
        eyebrow="Denver, CO · AI agents & software engineering"
        title="AI agents and software that take the manual work off your team."
        sub="Arcron designs, builds and runs AI agents and custom software for companies that have outgrown manual work but don't have engineers to spare. Senior engineers on the build, expected results set before we start, trusted by utilities and financial firms."
        primary={headerCta}
        secondary={{ label: "See what an agent does", href: "#workflow" }}
        aside={<AgentRunCard {...invoiceRun} />}
      />
      <ClientLogosSection />
      <ProblemSection tone="sunken" />
      <ServicesSection tone="surface" />
      <WorkflowSection
        tone="sunken"
        useCase={inboxDemo}
        intro={`Take the shared inbox. ${inboxDemo.intro}`}
      />
      <HowWeWorkSection tone="surface" />
      <GuaranteeSection tone="sunken" />
      {/* The old one-page site linked to /#contactus; keep those links landing
          on the form. */}
      <div id="contactus" aria-hidden="true" className="scroll-mt-header" />
      <ContactSection />
    </>
  );
}
