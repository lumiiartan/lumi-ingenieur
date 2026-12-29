"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Arrow, Icon, Kicker, pad } from "@/components/brand";
import { ContourField } from "@/components/contour-field";
import type { CatalogService } from "@/lib/catalog";

type Phase = {
  key: string;
  title: string;
  question: string;
  text: string;
  photo: string;
  alt: string;
  services: string[];
};

/**
 * "When do you need us?" The building life cycle as four phases. On large screens the phase
 * index stays pinned while the panels scroll past; a Signal point marks the active phase.
 */
export function Lifecycle({ phases, services, images }: { phases: Phase[]; services: CatalogService[]; images: React.ReactNode[] }) {
  const [active, setActive] = useState(0);
  const panels = useRef<(HTMLElement | null)[]>([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(Number((entry.target as HTMLElement).dataset.index));
        }
      },
      { rootMargin: "-45% 0px -45% 0px" },
    );
    panels.current.forEach((panel) => panel && observer.observe(panel));
    return () => observer.disconnect();
  }, []);

  return (
    <section className="lifecycle on-blue" aria-labelledby="lifecycle-title">
      <ContourField className="lifecycle-contours" color="188, 208, 230" opacity={0.2} levels={18} seed={29} />
      <div className="wrap grid lifecycle-grid">
        <div className="lifecycle-aside">
          <div className="lifecycle-sticky">
            <Kicker>Wann Sie uns brauchen</Kicker>
            <h2 id="lifecycle-title">Vom Grundstück bis zur Übergabe.</h2>
            <p className="muted lifecycle-intro">
              Jede Phase eines Bauvorhabens stellt eine andere Frage. Hier sehen Sie, welche Leistung wann gebraucht wird.
            </p>
            <ol className="phase-index" style={{ ["--active" as string]: active }} aria-label="Phasen">
              {phases.map((phase, index) => (
                <li key={phase.key} className={index === active ? "is-active" : ""}>
                  <a href={`#phase-${phase.key}`}>
                    <span className="num">{pad(index + 1)}</span>
                    {phase.title}
                  </a>
                </li>
              ))}
              <span className="phase-marker" aria-hidden="true" />
            </ol>
          </div>
        </div>
        <div className="lifecycle-panels">
          {phases.map((phase, index) => (
            <article
              key={phase.key}
              id={`phase-${phase.key}`}
              data-index={index}
              ref={(node) => {
                panels.current[index] = node;
              }}
              className={`phase-panel ${index === active ? "is-active" : ""}`}
            >
              <div className="phase-photo" data-reveal="image">
                {images[index]}
              </div>
              <p className="phase-step small num">
                Phase {pad(index + 1)} · {phase.title}
              </p>
              <h3 className="phase-question">{phase.question}</h3>
              <p className="phase-text muted">{phase.text}</p>
              <ul className="phase-services">
                {phase.services.map((slug) => {
                  const service = services.find((item) => item.slug === slug);
                  if (!service) return null;
                  return (
                    <li key={slug}>
                      <Link href={`/leistungen/${service.slug}/`}>
                        <Icon name={service.icon} />
                        <span>
                          <strong>{service.title}</strong>
                          <span className="phase-service-value">{service.value}</span>
                        </span>
                        <Arrow />
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
