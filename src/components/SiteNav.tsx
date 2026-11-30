"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import { headerCta, headerNav, SiteLink } from "./site-links";
import { buttonClass, focusRing } from "./styles";

const ctaButton = buttonClass("cta");

const navLink =
  "border-0 border-b-2 border-solid border-transparent py-space-2 text-label no-underline transition-colors duration-150";

function isActive(pathname: string | null, href: string) {
  if (!pathname) return false;
  return pathname === href || pathname.startsWith(`${href}/`);
}

function itemIsActive(pathname: string | null, item: SiteLink) {
  if (isActive(pathname, item.href)) return true;
  return item.children?.some((child) => isActive(pathname, child.href)) ?? false;
}

function Chevron({ open }: { open?: boolean }) {
  return (
    <svg
      width="12"
      height="12"
      viewBox="0 0 12 12"
      fill="none"
      aria-hidden="true"
      className={`transition-transform duration-150 ${open ? "rotate-180" : ""}`}
    >
      <path
        d="M2.5 4.5 6 8l3.5-3.5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function MenuIcon({ open }: { open: boolean }) {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {open ? (
        <>
          <path d="M18 6 6 18" />
          <path d="m6 6 12 12" />
        </>
      ) : (
        <>
          <path d="M4 6h16" />
          <path d="M4 12h16" />
          <path d="M4 18h16" />
        </>
      )}
    </svg>
  );
}

function DesktopItem({ item, pathname }: { item: SiteLink; pathname: string | null }) {
  const active = itemIsActive(pathname, item);
  const tone = "text-ink-muted hover:text-ink";
  const current = active ? "page" : undefined;
  // Hover and focus both outlive a click, so the dropdown is state-driven: it
  // closes on click, on a route change and on Escape, and reopens only when
  // the pointer or focus enters again.
  const [open, setOpen] = useState(false);
  const triggerRef = useRef<HTMLAnchorElement>(null);
  // Escape hands focus back to the trigger; that focus must not reopen the panel.
  const skipFocusOpen = useRef(false);

  // Close on any route change, including back and forward.
  const [lastPathname, setLastPathname] = useState(pathname);
  if (pathname !== lastPathname) {
    setLastPathname(pathname);
    setOpen(false);
  }

  if (!item.children?.length) {
    return (
      <Link
        href={item.href}
        aria-current={current}
        className={`${navLink} ${tone} aria-[current=page]:border-accent aria-[current=page]:text-ink ${focusRing}`}
      >
        {item.label}
      </Link>
    );
  }

  return (
    <div
      className="relative"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
      onFocus={() => {
        if (skipFocusOpen.current) {
          skipFocusOpen.current = false;
          return;
        }
        setOpen(true);
      }}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
      onKeyDown={(event) => {
        if (event.key !== "Escape" || !open) return;
        setOpen(false);
        if (document.activeElement !== triggerRef.current) {
          skipFocusOpen.current = true;
          triggerRef.current?.focus();
        }
      }}
    >
      <Link
        ref={triggerRef}
        href={item.href}
        onClick={() => setOpen(false)}
        aria-current={current}
        className={`${navLink} inline-flex items-center gap-space-1 ${tone} aria-[current=page]:border-accent aria-[current=page]:text-ink ${focusRing}`}
      >
        {item.label}
        <Chevron open={open} />
      </Link>
      {/* The top padding bridges the gap under the link, so the pointer never
          leaves the item on its way down to the panel. */}
      <div
        className={`absolute left-0 top-full z-20 pt-space-1 transition-[opacity,visibility] duration-150 ${
          open ? "visible opacity-100" : "invisible opacity-0"
        }`}
      >
        {/* A plain list of links, not an ARIA menu: Tab moves through it like
            the rest of the nav. */}
        <ul
          aria-label={item.label}
          className="m-0 min-w-[240px] list-none border border-solid border-line bg-surface-raised px-0 py-space-2 shadow-header"
        >
          {item.children.map((child) => (
            <li key={child.href}>
              <Link
                href={child.href}
                onClick={() => setOpen(false)}
                aria-current={isActive(pathname, child.href) ? "page" : undefined}
                className={`flex min-h-[40px] items-center px-space-4 text-label text-ink-muted no-underline transition-colors duration-150 hover:bg-surface-sunken hover:text-ink aria-[current=page]:text-ink ${focusRing}`}
              >
                {child.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function MobileItem({
  item,
  pathname,
  onNavigate,
}: {
  item: SiteLink;
  pathname: string | null;
  onNavigate: () => void;
}) {
  const [expanded, setExpanded] = useState(false);
  const active = itemIsActive(pathname, item);
  const tone = "text-ink-muted hover:text-ink";
  const current = active ? "page" : undefined;
  const panelId = useId();

  if (!item.children?.length) {
    return (
      <Link
        href={item.href}
        onClick={onNavigate}
        aria-current={current}
        className={`flex min-h-[44px] items-center border-0 border-l-2 border-solid border-transparent pl-space-3 text-label no-underline transition-colors duration-150 aria-[current=page]:border-accent aria-[current=page]:text-ink ${tone} ${focusRing}`}
      >
        {item.label}
      </Link>
    );
  }

  return (
    <div className="flex flex-col">
      <div className="flex min-h-[44px] items-stretch">
        <Link
          href={item.href}
          onClick={onNavigate}
          aria-current={current}
          className={`flex min-w-0 flex-1 items-center border-0 border-l-2 border-solid border-transparent pl-space-3 text-label no-underline transition-colors duration-150 aria-[current=page]:border-accent aria-[current=page]:text-ink ${tone} ${focusRing}`}
        >
          {item.label}
        </Link>
        <button
          type="button"
          aria-expanded={expanded}
          aria-controls={panelId}
          aria-label={`${expanded ? "Hide" : "Show"} ${item.label} links`}
          onClick={() => setExpanded((prev) => !prev)}
          className={`inline-flex w-[44px] cursor-pointer items-center justify-center border-0 bg-transparent p-0 text-ink-muted ${focusRing}`}
        >
          <Chevron open={expanded} />
        </button>
      </div>
      {/* `hidden` as a class: with preflight off, a display utility would
          override the `hidden` attribute and leave the panel open. */}
      <div id={panelId} className={expanded ? "flex flex-col pb-space-2" : "hidden"}>
        {item.children.map((child) => (
          <Link
            key={child.href}
            href={child.href}
            onClick={onNavigate}
            aria-current={isActive(pathname, child.href) ? "page" : undefined}
            className={`flex min-h-[40px] items-center border-0 border-l-2 border-solid border-transparent pl-space-8 text-label text-ink-muted no-underline transition-colors duration-150 hover:text-ink aria-[current=page]:border-accent aria-[current=page]:text-ink ${focusRing}`}
          >
            {child.label}
          </Link>
        ))}
      </div>
    </div>
  );
}

export default function SiteNav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const panelId = useId();
  const toggleRef = useRef<HTMLButtonElement>(null);

  // Close on any route change, including back and forward.
  const [lastPathname, setLastPathname] = useState(pathname);
  if (pathname !== lastPathname) {
    setLastPathname(pathname);
    setOpen(false);
  }

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      toggleRef.current?.focus();
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open]);

  const close = () => setOpen(false);

  return (
    <div className="ml-auto flex items-center gap-space-2 min-[761px]:gap-space-8">
      <nav aria-label="Main" className="hidden gap-space-6 min-[761px]:flex">
        {headerNav.map((item) => (
          <DesktopItem key={item.href} item={item} pathname={pathname} />
        ))}
      </nav>

      <Link href={headerCta.href} className={`${ctaButton} max-[420px]:hidden`}>
        {headerCta.label}
      </Link>

      <button
        ref={toggleRef}
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        aria-label={open ? "Close menu" : "Open menu"}
        onClick={() => setOpen((prev) => !prev)}
        className={`inline-flex h-[44px] w-[44px] cursor-pointer items-center justify-center rounded-md border-0 bg-transparent p-0 text-ink-muted transition-colors duration-150 hover:text-ink min-[761px]:hidden ${focusRing}`}
      >
        <MenuIcon open={open} />
      </button>

      <div
        id={panelId}
        hidden={!open}
        className="absolute inset-x-0 top-full border-0 border-y border-solid border-line bg-surface-raised min-[761px]:hidden"
      >
        <nav
          aria-label="Main"
          className="mx-auto flex max-w-container flex-col px-space-4 py-space-2"
        >
          {headerNav.map((item) => (
            <MobileItem
              key={item.href}
              item={item}
              pathname={pathname}
              onNavigate={close}
            />
          ))}
        </nav>
        <div className="mx-auto max-w-container px-space-4 pb-space-4 min-[421px]:hidden">
          <Link
            href={headerCta.href}
            onClick={close}
            className={`${ctaButton} w-full`}
          >
            {headerCta.label}
          </Link>
        </div>
      </div>
    </div>
  );
}
