import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AreaMap } from "@/components/area-map";
import { Arrow, Icon, Kicker } from "@/components/brand";
import { Page } from "@/components/page";
import { ProjectCard } from "@/components/project-card";
import { ClosingCta } from "@/components/site-footer";
import { cities, getCity, projects, services, site } from "@/lib/catalog";
import { distanceKm } from "@/lib/geo";

export function generateStaticParams() {
  return cities.map((city) => ({ stadt: city.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Promise<{ stadt: string }> }): Promise<Metadata> {
  const { stadt } = await params;
  const city = getCity(stadt);
  if (!city) return {};
  return {
    title: city.seoTitle,
    description: city.seoDescription,
    alternates: { canonical: `/einsatzgebiet/${city.slug}` },
  };
}

function bearing(from: { lat: number; lng: number }, to: { lat: number; lng: number }) {
  const dx = (to.lng - from.lng) * Math.cos((from.lat * Math.PI) / 180);
  const dy = to.lat - from.lat;
  const angle = ((Math.atan2(dx, dy) * 180) / Math.PI + 360) % 360;
  const names = ["nördlich", "nordöstlich", "östlich", "südöstlich", "südlich", "südwestlich", "westlich", "nordwestlich"];
  return names[Math.round(angle / 45) % 8];
}

export default async function CityPage({ params }: { params: Promise<{ stadt: string }> }) {
  const { stadt } = await params;
  const city = getCity(stadt);
  if (!city) notFound();
  const office = { lat: site.geo.lat, lng: site.geo.lng };
  const km = Math.round(distanceKm(office, city));
  const localProjects = projects.filter((project) => city.projectSlugs.includes(project.slug));

  return (
    <Page>
      <section className="page-hero" aria-labelledby="page-title">
        <div className="wrap grid">
          <div className="page-hero-title">
            <nav className="crumbs" aria-label="Brotkrumen">
              <Link href="/einsatzgebiet/">Einsatzgebiet</Link>
              <span aria-hidden="true">/</span>
              <span className="num">{city.slug === "langen" ? "Sitz des Büros" : `${km} km ${bearing(office, city)} von Langen`}</span>
            </nav>
            <h1 id="page-title">Vermessung in {city.name}</h1>
          </div>
          <div className="page-hero-aside">
            <p className="lead">{city.lead}</p>
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }} aria-label={`Über ${city.name}`}>
        <div className="wrap grid area-grid">
          <div className="area-copy">
            {city.body.map((paragraph) => (
              <p key={paragraph} className="muted" style={{ marginBottom: 16 }}>
                {paragraph}
              </p>
            ))}
            <p className="small" style={{ marginTop: 24 }}>
              Umgebung
            </p>
            <p>{city.nearby.join(", ")}</p>
          </div>
          <div className="area-figure" data-reveal>
            <AreaMap current={city.slug} />
          </div>
        </div>
      </section>

      <section className="section on-mist" aria-labelledby="local-services">
        <div className="wrap">
          <div className="section-head grid">
            <div className="section-head-title">
              <Kicker>Leistungen vor Ort</Kicker>
              <h2 id="local-services" data-reveal>
                Was wir in {city.name} messen.
              </h2>
            </div>
          </div>
          <ul className="service-links two">
            {services.map((service) => (
              <li key={service.slug}>
                <Link href={`/leistungen/${service.slug}/`}>
                  <Icon name={service.icon} />
                  {service.title}
                  <Arrow />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {localProjects.length > 0 ? (
        <section className="section" aria-labelledby="local-projects">
          <div className="wrap">
            <div className="section-head grid">
              <div className="section-head-title">
                <Kicker>Projekte in der Nähe</Kicker>
                <h2 id="local-projects" data-reveal>
                  Ausgeführt in der Region.
                </h2>
              </div>
            </div>
            <div className={`related-grid ${localProjects.length > 2 ? "three" : ""}`}>
              {localProjects.map((project) => (
                <ProjectCard key={project.slug} project={project} sizes="(min-width: 900px) 33vw, 100vw" />
              ))}
            </div>
          </div>
        </section>
      ) : null}

      <ClosingCta title={`Termin in ${city.name} anfragen.`} />
    </Page>
  );
}
