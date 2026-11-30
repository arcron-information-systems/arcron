import Link from "next/link";
import Wordmark from "./Wordmark";
import { footerDescription, footerGroups, privacyLink } from "./site-links";
import { focusRingOnBand as focusRing } from "./styles";

const footerLink = `text-body-sm text-band-ink no-underline underline-offset-[3px] hover:underline ${focusRing}`;

export default function SiteFooter() {
  return (
    <footer
      className="border-0 border-t border-solid border-band-line bg-band pb-space-8 pt-space-16 font-sans text-body-sm text-band-ink"
    >
      <div className="mx-auto grid max-w-container grid-cols-[minmax(0,2fr)_repeat(3,minmax(0,1fr))] gap-space-8 px-space-8 max-[760px]:grid-cols-2 max-[760px]:px-space-4">
        <div className="flex flex-col gap-space-4 max-[760px]:col-span-full">
          <Link href="/" className={`self-start rounded-sm ${focusRing}`}>
            <Wordmark variant="white" />
          </Link>
          <p className="max-w-[36ch] text-body-sm text-band-muted">
            {footerDescription}
          </p>
        </div>

        {footerGroups.map((group) => (
          <div key={group.label}>
            <h2 className="mb-space-3 font-mono text-eyebrow uppercase text-band-muted">
              {group.label}
            </h2>
            <ul className="flex list-none flex-col gap-space-2">
              {group.links.map(({ label, href }) => (
                <li key={href}>
                  <Link href={href} className={footerLink}>
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="mx-auto mt-space-12 max-w-container px-space-8 max-[760px]:px-space-4">
        <div className="flex flex-wrap justify-between gap-space-4 border-0 border-t border-solid border-band-line pt-space-6 text-[13px] leading-[20px] text-band-muted">
          <span>© {new Date().getFullYear()} Arcron Information Systems LLC</span>
          <Link href={privacyLink.href} className={footerLink}>
            {privacyLink.label}
          </Link>
        </div>
      </div>
    </footer>
  );
}
