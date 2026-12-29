import type { MetadataRoute } from "next";
import { site } from "@/lib/catalog";

export const dynamic = "force-static";

// Preview builds stay out of search engines; build with NEXT_PUBLIC_INDEXABLE=true when this version goes live.
export default function robots(): MetadataRoute.Robots {
  if (process.env.NEXT_PUBLIC_INDEXABLE !== "true") {
    return { rules: { userAgent: "*", disallow: "/" } };
  }
  return { rules: { userAgent: "*", allow: "/" }, sitemap: `${site.url}/sitemap.xml` };
}
