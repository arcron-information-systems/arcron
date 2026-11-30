import { contactIntro, contactTitle } from "@/src/site";
import ContactForm from "../ContactForm";
import Section, { SectionCopy, SectionHead } from "../Section";

export default function ContactSection({
  id = "contact",
  eyebrow = "Contact",
  title = contactTitle,
  intro = contactIntro,
}: Omit<SectionCopy, "tone">) {
  return (
    // The same clay rule as CtaBand, so the band has an edge in the dark theme,
    // where the section above it can be the same color.
    <Section
      tone="band"
      id={id}
      labelledBy={`${id}-title`}
      className="border-0 border-t-2 border-solid border-band-accent"
    >
      <SectionHead
        id={`${id}-title`}
        eyebrow={eyebrow}
        title={title}
        intro={intro}
        onBand
      />
      <div className="max-w-[800px]">
        <ContactForm />
      </div>
    </Section>
  );
}
