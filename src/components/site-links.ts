export type SiteLink = {
  label: string;
  href: string;
  children?: SiteLink[];
};

export type SiteLinkGroup = { label: string; links: SiteLink[] };

export const serviceLinks: SiteLink[] = [
  { label: "AI agents & automation", href: "/services/ai-agents" },
  {
    label: "Custom applications & cloud",
    href: "/services/custom-applications",
  },
  { label: "Data platforms & pipelines", href: "/services/data-platforms" },
  { label: "Websites & SEO", href: "/services/websites-seo" },
];

export const industryLinks: SiteLink[] = [
  // Placeholder slug until the Track 1 niches are chosen.
  { label: "Operations-heavy businesses", href: "/industries/operations" },
  { label: "Energy & utilities", href: "/industries/energy-utilities" },
  { label: "Financial services", href: "/industries/financial-services" },
];

export const headerNav: SiteLink[] = [
  { label: "Services", href: "/services", children: serviceLinks },
  { label: "Industries", href: "/industries", children: industryLinks },
  { label: "About", href: "/about" },
  { label: "Insights", href: "/insights" },
];

export const headerCta: SiteLink = {
  label: "Book a free consult",
  href: "/contact",
};

export const footerGroups: SiteLinkGroup[] = [
  {
    label: "Services",
    links: serviceLinks,
  },
  {
    label: "Industries",
    links: industryLinks,
  },
  {
    // Work stays out of the footer until the case studies are cleared to
    // promote; add `{ label: "Work", href: "/work" }` here when they are.
    label: "Company",
    links: [
      { label: "About", href: "/about" },
      { label: "Use cases", href: "/use-cases" },
      { label: "Insights", href: "/insights" },
      { label: "Contact", href: "/contact" },
    ],
  },
];

export const footerDescription =
  "Arcron designs, builds and runs AI agents and custom software for companies with no software team, or one that's already at capacity. Based in Denver, Colorado.";

export const privacyLink: SiteLink = { label: "Privacy", href: "/privacy" };
