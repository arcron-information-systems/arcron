export const focusRing =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus";

export const focusRingOnBand =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-band-accent";

export const container =
  "mx-auto w-full max-w-container px-space-4 min-[761px]:px-space-8";

export const cardGrid = "grid grid-cols-1 gap-space-6 min-[901px]:grid-cols-3";

export const pageTitle =
  "text-[32px] font-bold leading-[40px] tracking-[-0.015em] min-[761px]:text-display-lg";

export const prose = `flex max-w-measure flex-col gap-space-4 text-body text-ink [&_a]:text-accent [&_a]:underline [&_a]:decoration-1 [&_a]:underline-offset-4 hover:[&_a]:decoration-2 [&_a:focus-visible]:outline [&_a:focus-visible]:outline-2 [&_a:focus-visible]:outline-offset-2 [&_a:focus-visible]:outline-focus [&_h2]:mt-space-8 [&_h2]:text-heading-md [&_h3]:mt-space-4 [&_h3]:text-heading-sm [&_li]:mt-space-2 [&_ol]:list-decimal [&_ol]:pl-space-6 [&_strong]:font-semibold [&_ul]:list-disc [&_ul]:pl-space-6`;

export type ButtonVariant = "primary" | "cta" | "secondary" | "link";

const buttonBase =
  "inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-space-2 whitespace-nowrap rounded-md border border-solid px-[20px] py-space-3 font-sans text-label no-underline transition-colors duration-150 disabled:cursor-not-allowed disabled:opacity-50";

const buttonVariants: Record<ButtonVariant, { surface: string; band: string }> = {
  primary: {
    surface: "border-transparent bg-action text-on-action hover:bg-action-hover",
    band: "border-transparent bg-band-accent text-on-band-accent hover:bg-band-ink",
  },
  cta: {
    surface: "border-transparent bg-band-accent text-on-band-accent hover:bg-brand-clay",
    band: "border-transparent bg-band-accent text-on-band-accent hover:bg-band-ink",
  },
  secondary: {
    surface: "bg-transparent text-ink border-line-strong hover:border-ink",
    band: "bg-transparent text-band-ink border-band-muted hover:border-band-ink",
  },
  link: {
    surface: "text-accent",
    band: "text-band-accent",
  },
};

const linkBase =
  "inline-flex items-center gap-space-1 font-sans text-label underline decoration-1 underline-offset-4 hover:decoration-2 after:content-['→']";

export function buttonClass(variant: ButtonVariant, onBand = false) {
  const tone = onBand ? "band" : "surface";
  const ring = onBand ? focusRingOnBand : focusRing;
  const base = variant === "link" ? linkBase : buttonBase;
  return `${base} ${buttonVariants[variant][tone]} ${ring}`;
}
