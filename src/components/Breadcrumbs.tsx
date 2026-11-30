import Link from "next/link";
import { breadcrumbJsonLd, Crumb, JsonLd } from "@/src/seo";
import { focusRingOnBand } from "./styles";

export default function Breadcrumbs({ crumbs }: { crumbs: Crumb[] }) {
  const trail = [{ label: "Home", href: "/" }, ...crumbs];
  return (
    <>
      <JsonLd data={breadcrumbJsonLd(trail)} />
      <nav aria-label="Breadcrumb">
        <ol className="flex flex-wrap items-center gap-x-space-2 gap-y-space-1 text-body-sm text-band-muted">
          {trail.map((crumb, index) => {
            const current = index === trail.length - 1;
            return (
              <li key={crumb.href} className="flex items-center gap-space-2">
                {index > 0 && <span aria-hidden="true">/</span>}
                {current ? (
                  <span aria-current="page" className="text-band-ink">
                    {crumb.label}
                  </span>
                ) : (
                  <Link
                    href={crumb.href}
                    className={`rounded-sm text-band-muted underline decoration-1 underline-offset-4 transition-colors duration-150 hover:text-band-ink ${focusRingOnBand}`}
                  >
                    {crumb.label}
                  </Link>
                )}
              </li>
            );
          })}
        </ol>
      </nav>
    </>
  );
}
