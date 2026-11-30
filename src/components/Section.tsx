import Eyebrow from "./Eyebrow";
import { container } from "./styles";

export type Tone = "surface" | "sunken" | "band";

export type SectionCopy = {
  id?: string;
  tone?: Tone;
  eyebrow?: string;
  title?: string;
  intro?: string;
};

export function alternateTones(): () => Tone {
  let index = 0;
  return () => (index++ % 2 === 0 ? "surface" : "sunken");
}

const toneClass: Record<Tone, string> = {
  surface: "bg-surface text-ink",
  sunken: "bg-surface-sunken text-ink",
  band: "bg-band text-band-ink",
};

export default function Section({
  id,
  tone = "surface",
  labelledBy,
  className,
  children,
}: {
  id?: string;
  tone?: Tone;
  labelledBy?: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      className={`scroll-mt-header py-space-16 min-[761px]:py-space-24 ${toneClass[tone]} ${className ?? ""}`}
    >
      <div className={container}>{children}</div>
    </section>
  );
}

export function SectionHead({
  id,
  eyebrow,
  title,
  intro,
  onBand = false,
  centered = false,
}: {
  id: string;
  eyebrow: string;
  title: string;
  intro?: string;
  onBand?: boolean;
  centered?: boolean;
}) {
  return (
    <div
      className={`mb-space-8 flex max-w-[720px] flex-col gap-space-3 ${centered ? "mx-auto items-center text-center" : ""}`}
    >
      <Eyebrow onBand={onBand}>{eyebrow}</Eyebrow>
      <h2
        id={id}
        className={
          centered
            ? "text-[32px] font-bold leading-[40px] tracking-[-0.015em] min-[761px]:text-display-lg"
            : "text-heading-lg"
        }
      >
        {title}
      </h2>
      {intro && (
        <p
          className={`max-w-[60ch] text-body-lg ${onBand ? "text-band-muted" : "text-ink-muted"}`}
        >
          {intro}
        </p>
      )}
    </div>
  );
}
