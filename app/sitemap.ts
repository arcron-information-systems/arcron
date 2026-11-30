import { MetadataRoute } from "next";
import { industries, industryHref } from "@/src/content/industries";
import { insightHref, insights } from "@/src/content/insights";
import { serviceHref, services } from "@/src/content/services";
import { hrefForUseCase, useCases } from "@/src/content/use-cases";
import {
  caseStudies,
  caseStudiesPublished,
  caseStudyHref,
} from "@/src/content/work";
import { absoluteUrl } from "@/src/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  const routes: { path: string; priority: number }[] = [
    { path: "/", priority: 1 },
    { path: "/services", priority: 0.8 },
    ...services.map((service) => ({
      path: serviceHref(service.slug),
      priority: service.slug === "ai-agents" ? 0.9 : 0.8,
    })),
    { path: "/use-cases", priority: 0.6 },
    ...useCases.map((useCase) => ({ path: hrefForUseCase(useCase.slug), priority: 0.7 })),
    { path: "/industries", priority: 0.6 },
    ...industries.map((industry) => ({ path: industryHref(industry.slug), priority: 0.7 })),
    ...(caseStudiesPublished ? [{ path: "/work", priority: 0.7 }] : []),
    ...caseStudies.map((study) => ({ path: caseStudyHref(study.slug), priority: 0.6 })),
    { path: "/about", priority: 0.6 },
    { path: "/insights", priority: 0.5 },
    ...insights.map((insight) => ({ path: insightHref(insight.slug), priority: 0.5 })),
    { path: "/contact", priority: 0.8 },
    { path: "/privacy", priority: 0.2 },
  ];
  return routes.map(({ path, priority }) => ({
    url: absoluteUrl(path),
    lastModified,
    priority,
  }));
}
