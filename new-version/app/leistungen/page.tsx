import type { Metadata } from "next";
import Link from "next/link";
import { Arrow, Button, Icon, Kicker, pad } from "@/components/brand";
import { ContourField } from "@/components/contour-field";
import { Page } from "@/components/page";
import { Photo } from "@/components/photo";
import { ClosingCta } from "@/components/site-footer";
import { groups, servicesInGroup, services } from "@/lib/catalog";
import { quoteHref } from "@/lib/contact";

export const metadata: Metadata = {
  title: "Vermessungsleistungen in Langen, Frankfurt und Hessen",
  description:
    "Ingenieurvermessung, Absteckung, Lageplan, Bestandsvermessung, Laserscanning, Grenzanzeige und Wohnflächenberechnung. Büro in Langen.",
  alternates: { canonical: "/leistungen" },
};

const cross = (
  <svg viewBox="0 0 12 12" aria-hidden="true">
    <path d="M0 6h12M6 0v12" stroke="currentColor" strokeWidth="1.4" />
  </svg>
);

export default function ServicesPage() {
  return (
    <Page>
      <section className="page-hero" aria-labelledby="page-title">
        <ContourField className="page-hero-contours" opacity={0.8} seed={3} />
        <div className="wrap grid">
          <div className="page-hero-title">
            <Kicker>Leistungen</Kicker>
            <h1 id="page-title">Was LUMI misst und dokumentiert.</h1>
          </div>
          <div className="page-hero-aside">
            <p className="lead">
              Acht Leistungen für Hochbau, Tiefbau und private Vorhaben. Jede Seite beschreibt Ablauf, Ergebnis und die Grenzen dessen, was das Büro ausführt.
            </p>
          </div>
        </div>
      </section>

      <nav className="wrap" aria-label="Alle Leistungen">
        <ol className="service-toc">
          {services.map((service) => (
            <li key={service.slug}>
              <a href={`#${service.slug}`}>
                <span className="num">{pad(service.index + 1)}</span>
                <Icon name={service.icon} />
                <span>{service.title}</span>
                <Arrow />
              </a>
            </li>
          ))}
        </ol>
      </nav>

      {groups.map((group, groupIndex) => (
        <section key={group.key} aria-labelledby={`group-${group.key}`}>
          <div className="group-band">
            <div className="wrap grid">
              <p className="group-band-num small num">Bereich {pad(groupIndex + 1)}</p>
              <h2 id={`group-${group.key}`} data-reveal>
                {group.title}
              </h2>
              <p className="muted group-band-lead" data-reveal>
                {group.lead}
              </p>
            </div>
          </div>
          {servicesInGroup(group.key).map((service) => (
            <article key={service.slug} id={service.slug} className="chapter" aria-labelledby={`title-${service.slug}`}>
              <div className="wrap grid">
                <Link href={`/leistungen/${service.slug}/`} className="chapter-media" data-reveal="image" tabIndex={-1} aria-hidden="true">
                  <Photo name={service.photo} alt="" sizes="(min-width: 900px) 50vw, 100vw" />
                </Link>
                <div className="chapter-body" data-reveal>
                  <p className="chapter-head num">
                    <Icon name={service.icon} />
                    Leistung {pad(service.index + 1)}
                  </p>
                  <h3 id={`title-${service.slug}`}>
                    <Link href={`/leistungen/${service.slug}/`}>{service.title}</Link>
                  </h3>
                  <p className="chapter-value">{service.value}</p>
                  <p className="chapter-intro">{service.intro}</p>
                  <p className="chapter-label small">Typische Anlässe</p>
                  <ul className="when-list">
                    {service.when.map((item) => (
                      <li key={item}>
                        {cross}
                        {item}
                      </li>
                    ))}
                  </ul>
                  <div className="chapter-actions">
                    <Button href={`/leistungen/${service.slug}/`}>Mehr zur Leistung</Button>
                    <Link href={quoteHref(service.slug)} className="text-link">
                      Angebot anfragen <Arrow />
                    </Link>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </section>
      ))}

      <ClosingCta title="Nicht sicher, was Sie brauchen?" text="Beschreiben Sie das Vorhaben. Wir sagen Ihnen, welche Leistung passt, und schicken ein Angebot. Rückmeldung innerhalb von 24 Stunden." />
    </Page>
  );
}
