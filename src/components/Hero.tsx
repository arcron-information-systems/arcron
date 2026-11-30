import Link from "next/link";
import Eyebrow from "./Eyebrow";
import ParallaxScene from "./ParallaxScene";
import RidgelineArt from "./RidgelineArt";
import StarField from "./StarField";
import { buttonClass, container } from "./styles";

type HeroAction = { label: string; href: string };

export default function Hero({
  eyebrow,
  title,
  sub,
  primary,
  secondary,
  aside,
}: {
  eyebrow: string;
  title: string;
  sub: string;
  primary: HeroAction;
  secondary: HeroAction;
  aside: React.ReactNode;
}) {
  return (
    <section
      aria-labelledby="hero-title"
      className="relative overflow-hidden bg-band pb-[176px] pt-space-12 text-band-ink min-[861px]:py-space-24"
    >
      <ParallaxScene className="pointer-events-none absolute inset-0 [contain:strict]">
        <StarField className="absolute inset-0 h-full w-full" />
        {/* The ridgeline stays clear of the copy: on phones it sits in the
            padding under the buttons, and on wide screens it fades in to the
            right of the text column. */}
        <div className="absolute inset-x-0 bottom-0 h-[200px] [mask-image:linear-gradient(to_bottom,transparent,black_50%)] min-[861px]:inset-y-0 min-[861px]:left-auto min-[861px]:h-auto min-[861px]:w-[64%] min-[861px]:[mask-image:linear-gradient(to_right,transparent_28%,black_62%)]">
          <RidgelineArt className="h-full w-full" />
        </div>
      </ParallaxScene>
      <div
        className={`${container} relative grid grid-cols-1 will-change-transform items-center gap-space-12 min-[861px]:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]`}
      >
        <div className="flex min-w-0 flex-col gap-space-6">
          <Eyebrow onBand>{eyebrow}</Eyebrow>
          <h1
            id="hero-title"
            className="text-[40px] font-bold leading-[46px] tracking-[-0.02em] text-band-ink min-[861px]:text-display-xl"
          >
            {title}
          </h1>
          <p className="max-w-[56ch] text-body-lg text-band-muted">{sub}</p>
          <div className="flex flex-wrap gap-space-3">
            <Link href={primary.href} className={buttonClass("primary", true)}>
              {primary.label}
            </Link>
            <Link
              href={secondary.href}
              className={buttonClass("secondary", true)}
            >
              {secondary.label}
            </Link>
          </div>
        </div>
        <div className="hidden min-[861px]:flex min-[861px]:justify-end">{aside}</div>
      </div>
    </section>
  );
}
