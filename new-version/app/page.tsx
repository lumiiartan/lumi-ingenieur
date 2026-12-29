import Link from "next/link";
import { AreaMap } from "@/components/area-map";
import { Arrow, Button, Kicker, pad } from "@/components/brand";
import { ContourField } from "@/components/contour-field";
import { Lifecycle } from "@/components/lifecycle";
import { Page } from "@/components/page";
import { Photo } from "@/components/photo";
import { ProjectCard } from "@/components/project-card";
import { ServiceIndex } from "@/components/service-index";
import { ClosingCta } from "@/components/site-footer";
import { SurveyHud } from "@/components/survey-hud";
import { audiences, featuredProjects, groups, phases, projects, reviews, services, site } from "@/lib/catalog";
import { formatDegrees, formatMetres, toUtm32 } from "@/lib/geo";

const office = toUtm32(site.geo.lat, site.geo.lng);

const strengths = [
  { title: "Staatlich anerkannter Ingenieur", text: "Aziz Lumi führt das Büro und ist staatlich anerkannter Ingenieur nach dem Hessischen Ingenieurgesetz." },
  { title: "Über 10 Jahre Erfahrung", text: "Seit über 10 Jahren arbeitet er als Vermessungsingenieur und Projektleiter." },
  { title: "Büro in Langen", text: "Von der Südlichen Ringstraße aus betreut LUMI Frankfurt, das Rhein-Main-Gebiet und etwa 200 km Umkreis." },
  { title: "Messung und Plan", text: "Totalstation, GNSS und Laserscanner. Ergebnisse als PDF und in den gängigen CAD-Formaten." },
];

const process = [
  { title: "Anfrage", text: "Sie beschreiben das Vorhaben, nennen die Adresse und senden vorhandene Pläne." },
  { title: "Angebot", text: "Wir prüfen die Unterlagen. Vor dem Termin erhalten Sie ein individuelles Angebot." },
  { title: "Messung vor Ort", text: "Mit Totalstation, GNSS oder Laserscanner, je nachdem, was das Vorhaben braucht." },
  { title: "Übergabe", text: "Plan, Koordinatenliste oder Protokoll. Als PDF und auf Wunsch als DWG oder DXF." },
];

export default function HomePage() {
  const [first, ...rest] = featuredProjects;
  const [lead, ...moreReviews] = reviews;

  return (
    <Page>
      {/* Hero: one sentence, one action, one image (brand guidelines, page 47). */}
      <section className="hero" aria-labelledby="hero-title">
        <ContourField className="hero-contours" opacity={0.95} seed={11} />
        <div className="wrap grid hero-grid">
          <div className="hero-copy">
            <p className="hero-kicker small">
              <span className="hero-kicker-dot" aria-hidden="true" />
              Ingenieur- und Vermessungsbüro in Langen (Hessen)
            </p>
            <h1 id="hero-title" className="display hero-title">
              <span className="line">
                <span>Jedes Bauwerk</span>
              </span>
              <span className="line">
                <span>beginnt mit</span>
              </span>
              <span className="line">
                <span>
                  einem Punkt<span className="hero-point" aria-hidden="true" />
                  <span className="sr-only">.</span>
                </span>
              </span>
            </h1>
          </div>
          <div className="hero-aside">
            <p className="lead">
              LUMI misst Grundstücke, Gebäude und Baustellen und liefert die Pläne, Höhen und Protokolle für Planung und Ausführung. Von Langen aus in Frankfurt und im
              Rhein-Main-Gebiet.
            </p>
            <div className="hero-actions">
              <Button href="/leistungen/">Leistungen entdecken</Button>
              <Button href="/projekte/" variant="line">
                Projekte ansehen
              </Button>
            </div>
          </div>
        </div>

        <div className="wrap hero-axis" aria-hidden="true">
          <span className="hero-axis-line" />
          <span className="hero-axis-cross" />
          <span className="hero-axis-label small num">
            {formatDegrees(site.geo.lat, "N", "S")} · {formatDegrees(site.geo.lng, "O", "W")}
          </span>
        </div>

        <div className="hero-plate">
          <div className="hero-plate-media">
            <Photo name="p2" alt="Totalstation von LUMI auf einem Stativ an einer Kreuzung in Langen" sizes="100vw" priority position="50% 38%" />
          </div>
          <SurveyHud east={office.east} north={office.north} />
        </div>
      </section>

      {/* Statement and figures from the original site. */}
      <section className="section statement" aria-labelledby="statement-title">
        <div className="wrap grid">
          <Kicker className="statement-kicker">Das Büro</Kicker>
          <h2 id="statement-title" className="statement-text" data-reveal>
            Wir messen, was gebaut wird, und liefern die Pläne dazu. Präzise, klar erklärt und im vereinbarten Format.
          </h2>
          <dl className="facts">
            <div data-reveal>
              <dt className="small">Leistungen für Bau, Planung und Bestand</dt>
              <dd className="num" data-count={services.length}>
                {services.length}
              </dd>
            </div>
            <div data-reveal>
              <dt className="small">Jahre Erfahrung als Vermessungsingenieur</dt>
              <dd className="num" data-count="10" data-suffix="+">
                10+
              </dd>
            </div>
            <div data-reveal>
              <dt className="small">Kilometer Einsatzradius um Frankfurt</dt>
              <dd className="num" data-count={site.radiusKm}>
                {site.radiusKm}
              </dd>
            </div>
            <div data-reveal>
              <dt className="small">Stunden bis zur Rückmeldung auf Ihre Anfrage</dt>
              <dd className="num" data-count="24">
                24
              </dd>
            </div>
          </dl>
        </div>
      </section>

      <Lifecycle
        phases={phases}
        services={services}
        images={phases.map((phase) => (
          <Photo key={phase.key} name={phase.photo} alt={phase.alt} sizes="(min-width: 900px) 50vw, 100vw" />
        ))}
      />

      <section className="section services-home" id="leistungen" aria-labelledby="services-title">
        <div className="wrap">
          <div className="section-head grid">
            <div className="section-head-title">
              <Kicker>Leistungen</Kicker>
              <h2 id="services-title" data-reveal>
                Acht Leistungen, klar beschrieben und klar abgegrenzt.
              </h2>
            </div>
            <p className="section-head-text muted" data-reveal>
              Jede Leistung hat eine eigene Seite mit Ablauf, Ergebnis, typischen Fragen und dem, was das Büro nicht ausführt. Wählen Sie, wer Sie sind, und sehen Sie, was
              zu Ihrem Vorhaben passt.
            </p>
          </div>
          <ServiceIndex
            services={services}
            groups={groups}
            audiences={audiences}
            previews={Object.fromEntries(services.map((service) => [service.slug, <Photo key={service.slug} name={service.photo} alt="" sizes="320px" />]))}
          />
        </div>
      </section>

      <section className="section on-mist projects-home" aria-labelledby="projects-title">
        <div className="wrap">
          <div className="section-head grid">
            <div className="section-head-title">
              <Kicker>Projekte</Kicker>
              <h2 id="projects-title" data-reveal>
                Ausgeführte Aufträge.
              </h2>
            </div>
            <div className="section-head-text">
              <p className="muted" data-reveal>
                Von der Straße im Auftrag der Stadt Langen bis zur Industriehalle am Flughafen Frankfurt.
              </p>
              <Link href="/projekte/" className="text-link">
                Alle {projects.length} Projekte <Arrow />
              </Link>
            </div>
          </div>
          <div className="featured">
            <ProjectCard project={first} className="featured-1" sizes="(min-width: 900px) 58vw, 100vw" />
            {rest.map((project, index) => (
              <ProjectCard key={project.slug} project={project} className={`featured-${index + 2}`} sizes="(min-width: 900px) 40vw, 100vw" />
            ))}
          </div>
        </div>
      </section>

      <section className="section process" aria-labelledby="process-title">
        <div className="wrap">
          <div className="section-head grid">
            <div className="section-head-title">
              <Kicker>Ablauf</Kicker>
              <h2 id="process-title" data-reveal>
                So läuft ein Auftrag ab.
              </h2>
            </div>
            <p className="section-head-text muted" data-reveal>
              Vier Schritte, vom ersten Kontakt bis zu den Daten in Ihrem Planungsprogramm. Auf eine Anfrage antworten wir innerhalb von 24 Stunden.
            </p>
          </div>
          <ol className="process-steps" data-reveal>
            <li className="process-ruler" aria-hidden="true">
              <span />
            </li>
            {process.map((step, index) => (
              <li key={step.title} className="process-step" style={{ ["--i" as string]: index }}>
                <span className="process-num num">{pad(index + 1)}</span>
                <h3>{step.title}</h3>
                <p className="muted">{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section trust on-blue" aria-labelledby="trust-title">
        <div className="wrap grid trust-grid">
          <div className="trust-intro">
            <Kicker>Warum LUMI</Kicker>
            <h2 id="trust-title" data-reveal>
              Ein Ergebnis, auf das man bauen kann.
            </h2>
          </div>
          <ul className="strengths">
            {strengths.map((item, index) => (
              <li key={item.title} data-reveal style={{ ["--i" as string]: index }}>
                <span className="num small">{pad(index + 1)}</span>
                <h3>{item.title}</h3>
                <p className="muted">{item.text}</p>
              </li>
            ))}
          </ul>
          <figure className="review-lead" data-reveal>
            <blockquote>
              <p>{lead.text}</p>
            </blockquote>
            <figcaption className="small">
              {lead.name}, {lead.date}
            </figcaption>
          </figure>
          <ul className="reviews">
            {moreReviews.map((review) => (
              <li key={review.name} data-reveal>
                <blockquote>
                  <p>{review.text}</p>
                </blockquote>
                <p className="small">
                  {review.name}, {review.date}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section area-home" aria-labelledby="area-title">
        <div className="wrap grid area-grid">
          <div className="area-copy">
            <Kicker>Einsatzgebiet</Kicker>
            <h2 id="area-title" data-reveal>
              Von Langen aus, im Umkreis von 200 km.
            </h2>
            <p className="muted" data-reveal>
              Das Büro liegt in der Südlichen Ringstraße 107. Der Schwerpunkt ist das Rhein-Main-Gebiet. Vorhaben im Umkreis von etwa 200 Kilometern um Frankfurt fahren wir
              an, wenn Termin und Aufwand passen.
            </p>
            <p className="area-coords small num">
              ETRS89 / UTM 32N · E {formatMetres(office.east)} · N {formatMetres(office.north)}
            </p>
            <Link href="/einsatzgebiet/" className="text-link">
              Alle Orte im Einsatzgebiet <Arrow />
            </Link>
          </div>
          <div className="area-figure" data-reveal>
            <AreaMap />
          </div>
        </div>
      </section>

      <ClosingCta />
    </Page>
  );
}
