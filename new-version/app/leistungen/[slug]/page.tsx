import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Arrow, Button, Icon, Kicker, pad } from "@/components/brand";
import { JsonLd } from "@/components/json-ld";
import { Page } from "@/components/page";
import { Photo } from "@/components/photo";
import { ProjectCard } from "@/components/project-card";
import { ClosingCta } from "@/components/site-footer";
import { getService, groups, projectsForService, services, site } from "@/lib/catalog";
import { quoteHref } from "@/lib/contact";

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) return {};
  return {
    title: service.seoTitle,
    description: service.seoDescription,
    alternates: { canonical: `/leistungen/${service.slug}` },
  };
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();

  const next = services[(service.index + 1) % services.length];
  const group = groups.find((item) => item.key === service.group);
  const siblings = services.filter((item) => item.group === service.group && item.slug !== service.slug);
  const related = projectsForService(service.slug).slice(0, 3);

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        name: service.title,
        description: service.seoDescription,
        url: `${site.url}/leistungen/${service.slug}`,
        provider: { "@id": `${site.url}/#organization` },
        areaServed: "Rhein-Main-Gebiet, Hessen",
      },
      {
        "@type": "FAQPage",
        mainEntity: service.faqs.map((faq) => ({
          "@type": "Question",
          name: faq.q,
          acceptedAnswer: { "@type": "Answer", text: faq.a },
        })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Leistungen", item: `${site.url}/leistungen` },
          { "@type": "ListItem", position: 2, name: service.title, item: `${site.url}/leistungen/${service.slug}` },
        ],
      },
    ],
  };

  return (
    <Page>
      <JsonLd data={jsonLd} />
      <section className="page-hero" aria-labelledby="page-title">
        <div className="wrap grid">
          <div className="page-hero-title">
            <nav className="crumbs num" aria-label="Brotkrumen">
              <Link href="/leistungen/">Leistungen</Link>
              <span aria-hidden="true">/</span>
              <span>{group?.title}</span>
              <span aria-hidden="true">/</span>
              <span>{pad(service.index + 1)}</span>
            </nav>
            <h1 id="page-title">{service.title}</h1>
            <p className="lead" style={{ marginTop: 24, color: "var(--blue)" }}>
              {service.value}
            </p>
            <p className="muted" style={{ marginTop: 16, maxWidth: "60ch" }}>
              {service.intro}
            </p>
            <div className="page-hero-actions">
              <Button href={quoteHref(service.slug)}>Angebot anfragen</Button>
              <Button href={site.phoneHref} variant="line">
                {site.phone}
              </Button>
            </div>
          </div>
          <aside className="page-hero-aside glance" aria-label="Auf einen Blick">
            <Icon name={service.icon} className="glance-icon" />
            <dl>
              <div>
                <dt className="small">Für wen</dt>
                <dd>
                  <ul>
                    {service.audience.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </dd>
              </div>
              <div>
                <dt className="small">Was Sie erhalten</dt>
                <dd>
                  <ul>
                    {service.deliverables.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </dd>
              </div>
            </dl>
          </aside>
        </div>
      </section>

      <div className="plate" data-reveal="image">
        <Photo name={service.photo} alt={service.imageAlt} sizes="100vw" priority />
      </div>

      <section className="section on-blue when-band" aria-labelledby="when-title" style={{ marginTop: "clamp(64px, 8vw, 120px)" }}>
        <div className="wrap grid">
          <div className="when-band-title">
            <Kicker>Wann Sie diese Leistung brauchen</Kicker>
            <h2 id="when-title" data-reveal>
              Typische Anlässe.
            </h2>
          </div>
          <ul className="when-cards">
            {service.when.map((item, index) => (
              <li key={item} data-reveal style={{ ["--i" as string]: index }}>
                <span className="num">{pad(index + 1)}</span>
                <p>{item}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section scope" aria-labelledby="scope-title">
        <div className="wrap">
          <div className="grid">
            <div className="scope-title">
              <Kicker>Leistungsumfang</Kicker>
              <h2 id="scope-title" data-reveal>
                Was dazugehört.
              </h2>
            </div>
            <ul className="scope-list">
              {service.points.map((point, index) => (
                <li key={point.title} data-reveal style={{ ["--i" as string]: index % 2 }}>
                  <span className="num">{pad(index + 1)}</span>
                  <div>
                    <h3>{point.title}</h3>
                    <p>{point.text}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
          {service.note ? (
            <aside className="note-box" aria-label="Abgrenzung">
              <Icon name="dokument" />
              <div>
                <h3>Gut zu wissen</h3>
                <p>{service.note}</p>
              </div>
            </aside>
          ) : null}
        </div>
      </section>

      <section className="section on-mist" aria-labelledby="steps-title">
        <div className="wrap">
          <div className="section-head grid">
            <div className="section-head-title">
              <Kicker>Ablauf</Kicker>
              <h2 id="steps-title" data-reveal>
                So läuft es ab.
              </h2>
            </div>
            <p className="section-head-text muted" data-reveal>
              Nach Ihrer Anfrage melden wir uns innerhalb von 24 Stunden.
            </p>
          </div>
          <ol className="process-steps" data-reveal>
            <li className="process-ruler" aria-hidden="true">
              <span />
            </li>
            {service.steps.map((step, index) => (
              <li key={step.title} className="process-step" style={{ ["--i" as string]: index }}>
                <span className="process-num num">{pad(index + 1)}</span>
                <h3>{step.title}</h3>
                <p className="muted">{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {related.length > 0 ? (
        <section className="section" aria-labelledby="related-title">
          <div className="wrap">
            <div className="section-head grid">
              <div className="section-head-title">
                <Kicker>Projekte</Kicker>
                <h2 id="related-title" data-reveal>
                  Ausgeführt von LUMI.
                </h2>
              </div>
              <div className="section-head-text">
                <Link href="/projekte/" className="text-link">
                  Alle Projekte <Arrow />
                </Link>
              </div>
            </div>
            <div className={`related-grid ${related.length > 2 ? "three" : ""}`}>
              {related.map((project) => (
                <ProjectCard key={project.slug} project={project} sizes="(min-width: 900px) 33vw, 100vw" />
              ))}
            </div>
          </div>
        </section>
      ) : null}

      <section className="section faq-section" aria-labelledby="faq-title" style={related.length > 0 ? { paddingTop: 0 } : undefined}>
        <div className="wrap grid">
          <div className="faq-title">
            <Kicker>Fragen</Kicker>
            <h2 id="faq-title" data-reveal>
              Häufige Fragen.
            </h2>
            <p className="muted" style={{ marginTop: 20, maxWidth: "32ch" }}>
              Ihre Frage ist nicht dabei?{" "}
              <a href={site.phoneHref} style={{ color: "var(--blue)", borderBottom: "1px solid var(--stone)" }}>
                Rufen Sie an
              </a>
              .
            </p>
          </div>
          <div className="faq">
            {service.faqs.map((faq, index) => (
              <details key={faq.q} open={index === 0}>
                <summary>
                  {faq.q}
                  <span className="faq-sign" aria-hidden="true" />
                </summary>
                <p>{faq.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <div className="wrap">
        <div className="next-link">
          <p className="small">
            {siblings.length > 0 ? `Weitere Leistungen im Bereich ${group?.title}` : "Weitere Leistungen"}
          </p>
          {siblings.length > 0 ? (
            <ul className="sibling-links" style={{ marginTop: 0, marginBottom: 32 }}>
              {siblings.map((item) => (
                <li key={item.slug}>
                  <Link href={`/leistungen/${item.slug}/`} className="chip">
                    {item.title}
                  </Link>
                </li>
              ))}
            </ul>
          ) : null}
          <p className="small">Nächste Leistung · {pad(next.index + 1)}</p>
          <Link href={`/leistungen/${next.slug}/`}>
            {next.title}
            <Arrow />
          </Link>
        </div>
      </div>

      <ClosingCta
        title={`${service.title} anfragen.`}
        text={`Senden Sie uns die Adresse und die vorhandenen Unterlagen. Sie erhalten innerhalb von 24 Stunden eine Rückmeldung und vor dem Termin ein Angebot.`}
        service={{ slug: service.slug, title: service.title }}
      />
    </Page>
  );
}
