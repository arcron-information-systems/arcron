import Link from "next/link";

export const cardFocus =
  "has-[a:focus-visible]:outline has-[a:focus-visible]:outline-2 has-[a:focus-visible]:outline-offset-2 has-[a:focus-visible]:outline-focus";

// `isolate` keeps the stretched link's overlay inside the card.
export const cardClass = `isolate relative flex min-w-0 flex-col gap-space-4 rounded-lg border border-solid border-line bg-surface-raised transition-[box-shadow,border-color] duration-150 ${cardFocus}`;

export const linkedCardClass = "hover:border-line-strong hover:shadow-raised";

// The overlay covers the whole card, including the text, so every part of it
// is the link. It sits above the card's own text.
export const stretchedLink =
  "text-ink no-underline outline-none after:absolute after:inset-0 after:z-10 after:content-['']";

export default function ServiceCard({
  index,
  title,
  href,
  outcome,
  examples,
  stack,
}: {
  index: number;
  title: string;
  href: string;
  outcome: string;
  examples: string[];
  stack: string[];
}) {
  return (
    <article className={`${cardClass} ${linkedCardClass} p-space-8`}>
      <span
        aria-hidden="true"
        className="font-mono text-[12px] leading-[16px] tracking-[0.08em] text-accent"
      >
        {String(index).padStart(2, "0")}
      </span>
      <h3 className="text-heading-md">
        <Link href={href} className={stretchedLink}>
          {title}
        </Link>
      </h3>
      <p className="text-body text-ink">{outcome}</p>
      <ul className="flex flex-col gap-space-2 border-0 border-t border-solid border-line pt-space-4">
        {examples.map((example) => (
          <li
            key={example}
            className="relative pl-space-4 text-body-sm text-ink-muted before:absolute before:left-0 before:top-[10px] before:h-px before:w-[6px] before:bg-ink-muted before:content-['']"
          >
            {example}
          </li>
        ))}
      </ul>
      <p className="mt-auto font-mono text-[13px] leading-[20px] text-ink-muted">
        {stack.join(" · ")}
      </p>
    </article>
  );
}
