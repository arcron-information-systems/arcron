import { Metadata } from "next";
import { Faq } from "./components/FaqList";
import { siteName, siteShortName, siteUrl } from "./site";

export type Crumb = { label: string; href: string };

export function absoluteUrl(path: string) {
  return `${siteUrl}${path === "/" ? "" : path}`;
}

// Next drops the file-based app/opengraph-image when a page sets its own
// openGraph, so every page references it explicitly.
export const ogImage = {
  url: "/opengraph-image",
  width: 1200,
  height: 630,
  alt: siteName,
};

export function socialMetadata({
  title,
  description,
  path,
  type = "website",
}: {
  title: string;
  description: string;
  path: string;
  type?: "website" | "article";
}): Pick<Metadata, "openGraph" | "twitter"> {
  return {
    openGraph: {
      title,
      description,
      url: path,
      siteName,
      type,
      locale: "en_US",
      images: [ogImage],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImage.url],
    },
  };
}

// `title` gets " | Arcron" appended by the root layout's template. Pass
// `fullTitle` instead to set the whole title, brand included.
export function pageMetadata({
  title,
  fullTitle,
  description,
  path,
  type = "website",
}: {
  description: string;
  path: string;
  type?: "website" | "article";
} & (
  | { title: string; fullTitle?: undefined }
  | { title?: undefined; fullTitle: string }
)): Metadata {
  return {
    title: fullTitle ? { absolute: fullTitle } : title,
    description,
    alternates: { canonical: path },
    ...socialMetadata({
      title: fullTitle ?? `${title} | ${siteShortName}`,
      description,
      path,
      type,
    }),
  };
}

// The homepage's ProfessionalService entry, referenced as the provider of
// each service page.
export const providerJsonLd = {
  "@type": "ProfessionalService",
  "@id": `${siteUrl}/#service`,
  name: siteName,
  url: siteUrl,
};

export function serviceJsonLd({
  name,
  serviceType,
  description,
  path,
}: {
  name: string;
  serviceType: string;
  description: string;
  path: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${absoluteUrl(path)}#service`,
    name,
    serviceType,
    description,
    url: absoluteUrl(path),
    provider: providerJsonLd,
    areaServed: { "@type": "Country", name: "United States" },
  };
}

// Must match the questions and answers visible on the page.
export function faqJsonLd(faqs: Faq[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  };
}

export function breadcrumbJsonLd(crumbs: Crumb[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((crumb, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: crumb.label,
      item: absoluteUrl(crumb.href),
    })),
  };
}

export function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
