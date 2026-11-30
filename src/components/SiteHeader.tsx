import Link from "next/link";
import SiteNav from "./SiteNav";
import Wordmark from "./Wordmark";

export default function SiteHeader() {
  return (
    <>
      <a
        href="#main"
        className="sr-only rounded-md bg-surface-raised px-space-4 py-space-3 font-sans text-label text-ink focus:not-sr-only focus:fixed focus:left-space-4 focus:top-space-4 focus:z-30 focus:outline focus:outline-2 focus:outline-offset-2 focus:outline-focus"
      >
        Skip to content
      </a>
      <header
        className="sticky top-0 z-10 h-[64px] bg-surface-raised font-sans text-body text-ink shadow-header min-[761px]:h-header"
      >
        <div className="mx-auto flex h-full max-w-container items-center gap-space-8 px-space-4 min-[761px]:px-space-8">
          <Link
            href="/"
            className="shrink-0 rounded-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
          >
            <Wordmark preload />
          </Link>
          <SiteNav />
        </div>
      </header>
    </>
  );
}
