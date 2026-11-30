import Link from "next/link";
import Eyebrow from "@/src/components/Eyebrow";
import SiteFooter from "@/src/components/SiteFooter";
import SiteHeader from "@/src/components/SiteHeader";
import { headerCta } from "@/src/components/site-links";
import { buttonClass, container, pageTitle } from "@/src/components/styles";

export const metadata = {
  title: "Page not found",
  robots: { index: false },
};

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />
      <main id="main" tabIndex={-1} className="flex-1 outline-none">
        <section
          aria-labelledby="page-title"
          className="bg-surface py-space-16 min-[761px]:py-space-24"
        >
          <div className={`${container} flex max-w-container flex-col items-start gap-space-6`}>
            <Eyebrow>404</Eyebrow>
            <h1 id="page-title" className={pageTitle}>
              We couldn&apos;t find that page.
            </h1>
            <p className="max-w-[60ch] text-body-lg text-ink-muted">
              The link may be out of date. Start from the homepage, or tell us
              what you were looking for.
            </p>
            <div className="flex flex-wrap gap-space-3">
              <Link href="/" className={buttonClass("primary")}>
                Go to the homepage
              </Link>
              <Link href={headerCta.href} className={buttonClass("secondary")}>
                {headerCta.label}
              </Link>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
