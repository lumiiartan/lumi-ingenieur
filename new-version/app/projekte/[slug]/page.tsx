import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ViewTransition } from "react";
import { Arrow, Button, Icon, Kicker, pad } from "@/components/brand";
import { JsonLd } from "@/components/json-ld";
import { Page } from "@/components/page";
import { Photo } from "@/components/photo";
import { ClosingCta } from "@/components/site-footer";
import { getProject, getService, projects, site } from "@/lib/catalog";
import { quoteHref } from "@/lib/contact";

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  return {
    title: project.title,
    description: project.text.slice(0, 158),
    alternates: { canonical: `/projekte/${project.slug}` },
  };
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const previous = projects[(project.index - 1 + projects.length) % projects.length];
  const next = projects[(project.index + 1) % projects.length];
  const services = project.services.map((serviceSlug) => getService(serviceSlug)).filter((service) => service !== undefined);
  const primary = services[0];

  return (
    <Page>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Projekte", item: `${site.url}/projekte` },
            { "@type": "ListItem", position: 2, name: project.title, item: `${site.url}/projekte/${project.slug}` },
          ],
        }}
      />
      <section className="page-hero" aria-labelledby="page-title">
        <div className="wrap grid">
          <div className="page-hero-title" style={{ gridColumn: "1 / -1" }}>
            <nav className="crumbs num" aria-label="Brotkrumen">
              <Link href="/projekte/">Projekte</Link>
              <span aria-hidden="true">/</span>
              <span>{pad(project.index + 1)}</span>
              <span aria-hidden="true">/</span>
              <span>{project.category}</span>
            </nav>
            <h1 id="page-title" style={{ maxWidth: "20ch" }}>
              {project.title}
            </h1>
          </div>
        </div>
      </section>

      <div className="project-hero-media">
        <ViewTransition name={`project-${project.slug}`} share="morph" default="none">
          <div className="project-card-frame">
            <Photo name={project.photo} alt={project.imageAlt} sizes="100vw" priority />
          </div>
        </ViewTransition>
      </div>

      <section className="section project-body" aria-label="Projektbeschreibung">
        <div className="wrap grid">
          <div className="project-text">
            <Kicker>Aufgabe</Kicker>
            <p className="lead" data-reveal>
              {project.text}
            </p>
            <h2 className="sr-only">Umfang der Vermessung</h2>
            <ol className="scope-steps" data-reveal>
              {project.scope.map((item, index) => (
                <li key={item}>
                  <span className="num">{pad(index + 1)}</span>
                  {item}
                </li>
              ))}
            </ol>
          </div>
          <aside className="project-facts" aria-label="Projektdaten">
            <dl className="facts-table">
              <div>
                <dt>Ort</dt>
                <dd>{project.place}</dd>
              </div>
              <div>
                <dt>Objekt</dt>
                <dd>{project.object}</dd>
              </div>
              {project.client ? (
                <div>
                  <dt>Auftraggeber</dt>
                  <dd>{project.client}</dd>
                </div>
              ) : null}
              <div>
                <dt>Kategorie</dt>
                <dd>{project.category}</dd>
              </div>
              <div>
                <dt>Leistungen</dt>
                <dd>
                  {services.map((service, index) => (
                    <span key={service.slug}>
                      {index > 0 ? ", " : null}
                      <Link href={`/leistungen/${service.slug}/`}>{service.title}</Link>
                    </span>
                  ))}
                </dd>
              </div>
            </dl>
            {primary ? (
              <div style={{ marginTop: 32 }}>
                <Button href={quoteHref(primary.slug)}>Ähnliches Vorhaben anfragen</Button>
              </div>
            ) : null}
          </aside>
        </div>
      </section>

      {services.length > 0 ? (
        <section className="section on-mist" aria-labelledby="used-title">
          <div className="wrap">
            <div className="section-head grid">
              <div className="section-head-title">
                <Kicker>Eingesetzte Leistungen</Kicker>
                <h2 id="used-title" data-reveal>
                  Was dahintersteht.
                </h2>
              </div>
            </div>
            <div className="related-grid">
              {services.map((service) => (
                <Link key={service.slug} href={`/leistungen/${service.slug}/`} className="channel" data-reveal>
                  <Icon name={service.icon} />
                  <span>
                    <span className="channel-label small">{service.title}</span>
                    <span className="channel-value">
                      {service.value}
                      <Arrow />
                    </span>
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      <nav className="wrap pager" aria-label="Weitere Projekte">
        <Link href={`/projekte/${previous.slug}/`}>
          <span className="small">Vorheriges Projekt</span>
          <span>{previous.title}</span>
        </Link>
        <Link href={`/projekte/${next.slug}/`}>
          <span className="small">Nächstes Projekt</span>
          <span>{next.title}</span>
        </Link>
      </nav>

      <ClosingCta
        title="Ein ähnliches Vorhaben?"
        text="Senden Sie uns die Adresse und die vorhandenen Unterlagen. Sie erhalten innerhalb von 24 Stunden eine Rückmeldung."
        service={primary ? { slug: primary.slug, title: primary.title } : undefined}
      />
    </Page>
  );
}
