import { clientLogos } from "@/src/content/work";
import { ClientLogo, LogoMarquee } from "../LogoStrip";
import { Tone } from "../Section";
import { container } from "../styles";

const toneClass: Record<Exclude<Tone, "band">, string> = {
  surface: "bg-surface",
  sunken: "bg-surface-sunken",
};

export default function ClientLogosSection({
  title = "Trusted by",
  tone = "surface",
  logos = clientLogos,
}: {
  title?: string;
  tone?: Exclude<Tone, "band">;
  logos?: ClientLogo[];
}) {
  return (
    <section
      aria-label={title}
      className={`border-0 border-b border-solid border-line py-space-8 ${toneClass[tone]}`}
    >
      <div className={container}>
        <LogoMarquee title={title} logos={logos} />
      </div>
    </section>
  );
}
