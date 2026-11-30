import Link from "next/link";
import { Crumb } from "@/src/seo";
import Breadcrumbs from "./Breadcrumbs";
import Eyebrow from "./Eyebrow";
import { buttonClass, container, pageTitle } from "./styles";

type PageAction = { label: string; href: string };
type HeroFact = { label: string; value: string };

export default function PageHero({
  crumbs,
  eyebrow,
  title,
  sub,
  primary,
  secondary,
  facts,
}: {
  crumbs: Crumb[];
  eyebrow: string;
  title: string;
  sub?: string;
  primary?: PageAction;
  secondary?: PageAction;
  facts?: HeroFact[];
}) {
  return (
    <section
      aria-labelledby="page-title"
      className="bg-band py-space-12 text-band-ink min-[761px]:py-space-16"
    >
      <div className={`${container} flex flex-col gap-space-8`}>
        <Breadcrumbs crumbs={crumbs} />
        <div
          className={`grid grid-cols-1 items-end gap-space-12 ${facts ? "min-[861px]:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]" : ""}`}
        >
          <div className="flex min-w-0 max-w-[820px] flex-col gap-space-6">
            <Eyebrow onBand>{eyebrow}</Eyebrow>
            <h1 id="page-title" className={`${pageTitle} text-band-ink`}>
              {title}
            </h1>
            {sub && (
              <p className="max-w-[60ch] text-body-lg text-band-muted">{sub}</p>
            )}
            {(primary || secondary) && (
              <div className="flex flex-wrap gap-space-3">
                {primary && (
                  <Link
                    href={primary.href}
                    className={buttonClass("primary", true)}
                  >
                    {primary.label}
                  </Link>
                )}
                {secondary && (
                  <Link
                    href={secondary.href}
                    className={buttonClass("secondary", true)}
                  >
                    {secondary.label}
                  </Link>
                )}
              </div>
            )}
          </div>
          {facts && (
            <dl className="flex flex-col gap-space-4 border-0 border-l border-solid border-band-line pl-space-6">
              {facts.map((fact) => (
                <div key={fact.label} className="flex flex-col gap-space-1">
                  <dt className="font-mono text-eyebrow uppercase text-band-muted">
                    {fact.label}
                  </dt>
                  <dd className="text-[16px] leading-[24px] text-band-ink">
                    {fact.value}
                  </dd>
                </div>
              ))}
            </dl>
          )}
        </div>
      </div>
    </section>
  );
}
