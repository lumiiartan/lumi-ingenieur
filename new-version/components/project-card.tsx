import Link from "next/link";
import { ViewTransition } from "react";
import { Arrow, pad } from "@/components/brand";
import { Photo } from "@/components/photo";
import type { CatalogProject } from "@/lib/catalog";

export function ProjectCard({
  project,
  sizes,
  className = "",
  headingLevel = 3,
}: {
  project: CatalogProject;
  sizes: string;
  className?: string;
  headingLevel?: 2 | 3;
}) {
  const Heading = headingLevel === 2 ? "h2" : "h3";
  return (
    <article className={`project-card ${className}`} data-reveal>
      <Link href={`/projekte/${project.slug}/`} className="project-card-link">
        <div className="project-card-media">
          <ViewTransition name={`project-${project.slug}`} share="morph" default="none">
            <div className="project-card-frame">
              <Photo name={project.photo} alt={project.imageAlt} sizes={sizes} />
            </div>
          </ViewTransition>
          <span className="project-card-cursor" aria-hidden="true">
            <svg viewBox="0 0 48 48">
              <circle cx="24" cy="24" r="17" fill="none" stroke="currentColor" strokeWidth="1" />
              <path d="M24 0v14M24 34v14M0 24h14M34 24h14" stroke="currentColor" strokeWidth="1" />
            </svg>
            Projekt ansehen
          </span>
        </div>
        <div className="project-card-meta small num">
          <span>{pad(project.index + 1)}</span>
          <span>{project.category}</span>
          <span>{project.place}</span>
        </div>
        <Heading className="project-card-title">
          {project.title}
          <Arrow />
        </Heading>
        {project.client ? <p className="project-card-client small">Auftraggeber: {project.client}</p> : null}
      </Link>
    </article>
  );
}
