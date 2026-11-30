import { MetadataRoute } from "next";
import { siteUrl } from "@/src/site";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: "/proposals/" },
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}
