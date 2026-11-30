import Link from "next/link";
import { cardFocus, linkedCardClass, stretchedLink } from "./ServiceCard";

export default function CaseStudyCard({
  client,
  title,
  summary,
  tags,
  metric,
  href,
}: {
  client: string;
  title: string;
  summary: string;
  tags: string[];
  metric?: { value: string; label: string };
  href?: string;
}) {
  const linked = href
    ? `isolate relative transition-[box-shadow,border-color] duration-150 ${linkedCardClass} ${cardFocus}`
    : "";
  return (
    <article
      className={`grid grid-cols-1 gap-x-space-8 gap-y-space-6 rounded-lg border border-solid border-line bg-surface-raised p-space-6 min-[721px]:grid-cols-[minmax(0,1fr)_auto] min-[721px]:p-space-8 ${linked}`}
    >
      <div className="flex min-w-0 flex-col gap-space-3">
        <span className="font-mono text-eyebrow uppercase text-ink-muted">
          {client}
        </span>
        <h3 className="text-heading-md">
          {href ? (
            <Link href={href} className={stretchedLink}>
              {title}
            </Link>
          ) : (
            title
          )}
        </h3>
        <p className="max-w-[60ch] text-body text-ink-muted">{summary}</p>
        <ul className="flex flex-wrap gap-space-2">
          {tags.map((tag) => (
            <li
              key={tag}
              className="rounded-sm border border-solid border-line px-space-2 py-[4px] font-mono text-[12px] leading-[16px] text-ink-muted"
            >
              {tag}
            </li>
          ))}
        </ul>
      </div>
      {metric && (
        <div className="flex min-w-[160px] flex-col gap-space-1 self-start border-0 border-t border-solid border-line pt-space-4 min-[721px]:border-l min-[721px]:border-t-0 min-[721px]:pl-space-6 min-[721px]:pt-0">
          <strong className="font-mono text-metric text-ink">
            {metric.value}
          </strong>
          <span className="text-body-sm text-ink-muted">{metric.label}</span>
        </div>
      )}
    </article>
  );
}
