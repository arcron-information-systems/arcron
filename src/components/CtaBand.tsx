import Link from "next/link";
import { contactIntro, contactTitle } from "@/src/site";
import Section, { SectionHead } from "./Section";
import { headerCta } from "./site-links";
import { buttonClass } from "./styles";

export default function CtaBand({
  title = contactTitle,
  intro = contactIntro,
}: {
  title?: string;
  intro?: string;
}) {
  return (
    <Section
      tone="band"
      labelledBy="cta-title"
      className="border-0 border-t-2 border-solid border-band-accent"
    >
      <SectionHead
        id="cta-title"
        eyebrow="Next step"
        title={title}
        intro={intro}
        onBand
      />
      <div>
        <Link href={headerCta.href} className={buttonClass("primary", true)}>
          {headerCta.label}
        </Link>
      </div>
    </Section>
  );
}
