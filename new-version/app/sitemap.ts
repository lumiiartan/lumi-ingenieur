import type { MetadataRoute } from "next";
import { cities, projects, services, site } from "@/lib/catalog";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const entry = (path: string, priority: number) => ({
    url: `${site.url}${path}`,
    lastModified: "2026-12-29",
    changeFrequency: "monthly" as const,
    priority,
  });
  return [
    entry("/", 1),
    ...["/leistungen", "/projekte", "/einsatzgebiet", "/ueber-uns", "/kontakt"].map((path) => entry(path, 0.8)),
    ...services.map((service) => entry(`/leistungen/${service.slug}`, 0.8)),
    ...projects.map((project) => entry(`/projekte/${project.slug}`, 0.6)),
    ...cities.map((city) => entry(`/einsatzgebiet/${city.slug}`, 0.7)),
    entry("/impressum", 0.3),
    entry("/datenschutz", 0.3),
  ];
}
