import Link from "next/link";
import { cardClass, linkedCardClass, stretchedLink } from "./ServiceCard";

export default function InfoCard({
  title,
  body,
  meta,
  href,
}: {
  title: string;
  body: string;
  meta?: string;
  href?: string;
}) {
  return (
    <article
      className={`${cardClass} ${href ? linkedCardClass : ""} p-space-6`}
    >
      <h3 className="text-heading-sm">
        {href ? (
          <Link href={href} className={stretchedLink}>
            {title}
          </Link>
        ) : (
          title
        )}
      </h3>
      <p className="text-body-sm text-ink-muted">{body}</p>
      {meta && (
        <p className="mt-auto font-mono text-[13px] leading-[20px] text-ink-muted">
          {meta}
        </p>
      )}
    </article>
  );
}
