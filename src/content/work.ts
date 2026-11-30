import { ClientLogo } from "@/src/components/LogoStrip";

export type CaseStudy = {
  slug: string;
  client: string;
  industry: string;
  title: string;
  summary: string;
  description: string;
  tags: string[];
  metric?: { value: string; label: string };
  serviceSlugs: string[];
  stack: string[];
  problem: string[];
  built: string[];
  result: string[];
};

// A logo ships only with the client's written permission (see the Logos rule
// in docs/rebrand/arcron-design-system/README.md). Remove an entry to pull it.
export const clientLogos: ClientLogo[] = [
  {
    name: "Hawaiian Electric",
    src: "/images/clients/hawaiian-electric.png",
    width: 276,
    height: 55,
    displayHeight: 30,
  },
  {
    name: "Construct Collect Technologies",
    src: "/images/clients/construct-collect.png",
    width: 138,
    height: 96,
    displayHeight: 44,
  },
  {
    name: "Neverman Floor Artisans",
    src: "/images/clients/neverman-floor-artisans.png",
    width: 115,
    height: 96,
    displayHeight: 48,
  },
  {
    name: "McKinley Holdings Group",
    src: "/images/clients/mckinley-holdings-group.png",
    width: 224,
    height: 96,
    displayHeight: 40,
  },
  {
    name: "Construction Credit & Finance Group",
    src: "/images/clients/construction-credit-finance-group.png",
    width: 397,
    height: 96,
    displayHeight: 34,
  },
  {
    name: "22 Prevent",
    src: "/images/clients/22-prevent.png",
    width: 300,
    height: 94,
    displayHeight: 30,
  },
];

// Case studies are kept off the site for now. The drafts live outside git, in
// docs/drafts/case-studies.ts, because this repository is public. While this
// list is empty, /work and the case study pages return 404, the "Work"
// sections on service and industry pages are hidden, and the sitemap leaves
// them out.
export const caseStudies: CaseStudy[] = [];

export const caseStudiesPublished = caseStudies.length > 0;

export function getCaseStudy(slug: string) {
  return caseStudies.find((study) => study.slug === slug);
}

export const caseStudyHref = (slug: string) => `/work/${slug}`;
