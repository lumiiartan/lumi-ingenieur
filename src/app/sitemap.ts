import type { MetadataRoute } from "next";
import { cities } from "@/lib/cities";
import { services } from "@/lib/services";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/leistungen", "/projekte", "/einsatzgebiet", "/ueber-uns", "/kontakt", "/impressum", "/datenschutz"];
  return [
    ...pages.map((path) => ({
      url: `${site.url}${path || "/"}`,
      lastModified: "2026-12-25",
      changeFrequency: "monthly" as const,
      priority: path === "" ? 1 : 0.7,
    })),
    ...services.map((service) => ({
      url: `${site.url}/leistungen/${service.slug}`,
      lastModified: "2026-12-25",
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    ...cities.map((city) => ({
      url: `${site.url}/einsatzgebiet/${city.slug}`,
      lastModified: "2026-12-25",
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ];
}
