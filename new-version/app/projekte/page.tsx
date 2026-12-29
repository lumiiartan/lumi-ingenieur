import type { Metadata } from "next";
import Link from "next/link";
import { ViewTransition } from "react";
import { Arrow, Kicker, pad } from "@/components/brand";
import { ContourField } from "@/components/contour-field";
import { Page } from "@/components/page";
import { Photo } from "@/components/photo";
import { ProjectArchive } from "@/components/project-archive";
import { ClosingCta } from "@/components/site-footer";
import { projectCategories, projects } from "@/lib/catalog";

export const metadata: Metadata = {
  title: "Vermessungsprojekte in Langen, Frankfurt und Hessen",
  description:
    "Abgeschlossene Vermessungsprojekte von LUMI: Absteckung, Bestandsaufnahme, Lageplan, Wohnfläche und Grenzanzeige in Langen, Frankfurt und der Region.",
  alternates: { canonical: "/projekte" },
};

export default function ProjectsPage() {
  const categories = projectCategories.map((name) => ({ name, count: projects.filter((project) => project.category === name).length }));

  return (
    <Page>
      <section className="page-hero" aria-labelledby="page-title">
        <ContourField className="page-hero-contours" opacity={0.8} seed={17} />
        <div className="wrap grid">
          <div className="page-hero-title">
            <Kicker>Projekte</Kicker>
            <h1 id="page-title">Ausgeführte Aufträge.</h1>
          </div>
          <div className="page-hero-aside">
            <p className="lead">
              Ein Auszug aus Aufträgen in Langen, Frankfurt, Darmstadt und der weiteren Region, für Kommunen, Unternehmen und private Auftraggeber.
            </p>
          </div>
        </div>
      </section>

      <ProjectArchive categories={categories} items={projects.map(({ slug, category }) => ({ slug, category }))}>
        <div className="wrap">
          {projects.map((project) => (
            <article key={project.slug} className="spread" data-category={project.category} aria-labelledby={`title-${project.slug}`}>
              <div className="grid">
                <Link href={`/projekte/${project.slug}/`} className="spread-media project-card-link" tabIndex={-1} aria-hidden="true">
                  <div className="project-card-media" data-reveal="image">
                    <ViewTransition name={`project-${project.slug}`} share="morph" default="none">
                      <div className="project-card-frame">
                        <Photo name={project.photo} alt="" sizes="(min-width: 900px) 58vw, 100vw" />
                      </div>
                    </ViewTransition>
                    <span className="project-card-cursor">
                      <svg viewBox="0 0 48 48">
                        <circle cx="24" cy="24" r="17" fill="none" stroke="currentColor" strokeWidth="1" />
                        <path d="M24 0v14M24 34v14M0 24h14M34 24h14" stroke="currentColor" strokeWidth="1" />
                      </svg>
                      Projekt ansehen
                    </span>
                  </div>
                </Link>
                <div className="spread-body" data-reveal>
                  <span className="spread-index num" aria-hidden="true">
                    {pad(project.index + 1)}
                  </span>
                  <p className="spread-meta small">
                    <span>{project.category}</span>
                    <span>{project.place}</span>
                    {project.client ? <span>{project.client}</span> : null}
                  </p>
                  <h2 id={`title-${project.slug}`}>
                    <Link href={`/projekte/${project.slug}/`}>{project.title}</Link>
                  </h2>
                  <p className="muted">{project.text}</p>
                  <ul className="tags" aria-label="Umfang">
                    {project.scope.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                  <Link href={`/projekte/${project.slug}/`} className="text-link">
                    Projekt ansehen <Arrow />
                  </Link>
                </div>
              </div>
            </article>
          ))}
          <p className="archive-note small">
            Die Bilder zeigen die Art der Arbeit. Wo ein Projektfoto fehlt, steht eine Aufnahme aus dem Bestand des Büros oder eine sachliche Baustellenaufnahme.
          </p>
        </div>
      </ProjectArchive>

      <div style={{ height: "clamp(64px, 8vw, 120px)" }} />
      <ClosingCta title="Ein ähnliches Vorhaben?" text="Beschreiben Sie, was gemessen werden soll, und nennen Sie die Adresse. Sie erhalten innerhalb von 24 Stunden eine Rückmeldung." />
    </Page>
  );
}
