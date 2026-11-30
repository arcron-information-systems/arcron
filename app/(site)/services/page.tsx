import CtaBand from "@/src/components/CtaBand";
import PageHero from "@/src/components/PageHero";
import ComparisonSection from "@/src/components/sections/ComparisonSection";
import HowWeWorkSection from "@/src/components/sections/HowWeWorkSection";
import ServicesSection from "@/src/components/sections/ServicesSection";
import { headerCta } from "@/src/components/site-links";
import { agentSteps, projectSteps } from "@/src/content/engagement";
import { pageMetadata } from "@/src/seo";

export const metadata = pageMetadata({
  title: "AI, software, data and web engineering services",
  description:
    "Arcron builds AI agents and automation, custom applications on AWS, data platforms and pipelines, and websites with technical SEO. Senior-led, from Denver.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Services", href: "/services" }]}
        eyebrow="Services"
        title="Four services, one set of standards."
        sub="AI agents for the manual work in your operations, custom applications for the tools your team keeps asking for, data platforms for numbers you can trust, and websites that get found. Every engagement is senior-led, with a named engagement lead."
        primary={headerCta}
      />
      <ServicesSection
        tone="surface"
        eyebrow="What we build"
        title="Pick the problem, not the technology."
        note="We also donate engineering time to non-profits. Let us know how we can help make a difference."
      />
      <HowWeWorkSection
        id="agent-steps"
        tone="sunken"
        eyebrow="AI agents"
        title="Start with one workflow."
        intro="A free consult, a short assessment, a first agent in production, then monthly AI operations."
        steps={agentSteps}
      />
      <HowWeWorkSection
        id="project-steps"
        tone="surface"
        eyebrow="Applications, data and websites"
        title="A written plan before we build."
        intro="A paid technical assessment ends in architecture, scope and a fixed quote. Then we build against it."
        steps={projectSteps}
      />
      <ComparisonSection tone="sunken" />
      <CtaBand />
    </>
  );
}
