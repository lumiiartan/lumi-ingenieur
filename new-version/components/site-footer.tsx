import Link from "next/link";
import { Arrow, Button, CroppedSymbol, Icon, WhatsAppGlyph } from "@/components/brand";
import { services, site } from "@/lib/catalog";
import { quoteHref, whatsappEnabled, whatsappHref } from "@/lib/contact";
import { mainNav } from "@/lib/nav";

const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

/** Closing call to action on Deep Blue. Carries the cropped symbol, so the footer below does not. */
export function ClosingCta({
  title = "Was sollen wir für Sie messen?",
  text = "Beschreiben Sie das Vorhaben und nennen Sie die Adresse. Sie erhalten innerhalb von 24 Stunden eine Rückmeldung.",
  service,
}: {
  title?: string;
  text?: string;
  service?: { slug: string; title: string };
}) {
  return (
    <section className="closing on-blue" aria-labelledby="closing-title">
      <CroppedSymbol className="closing-symbol" />
      <div className="wrap closing-inner">
        <div className="closing-copy" data-reveal>
          <h2 id="closing-title" className="h1">
            {title}
          </h2>
          <p className="lead closing-text">{text}</p>
          <div className="closing-actions">
            <Button href={quoteHref(service?.slug)} variant="light">
              {service ? `${service.title} anfragen` : "Angebot anfragen"}
            </Button>
            <Button href={site.phoneHref} variant="line-light">
              Anrufen
            </Button>
          </div>
        </div>
        <dl className="closing-channels" data-reveal>
          <div>
            <dt className="small">Telefon</dt>
            <dd>
              <a href={site.phoneHref} className="num">
                <Icon name="telefon" />
                {site.phone}
              </a>
            </dd>
          </div>
          {whatsappEnabled ? (
            <div>
              <dt className="small">WhatsApp</dt>
              <dd>
                <a href={whatsappHref(service ? `Guten Tag, ich habe eine Anfrage zu: ${service.title}.` : undefined)} target="_blank" rel="noopener noreferrer">
                  <WhatsAppGlyph />
                  Nachricht schreiben
                </a>
              </dd>
            </div>
          ) : null}
          <div>
            <dt className="small">E-Mail</dt>
            <dd>
              <a href={`mailto:${site.email}`}>
                <Icon name="e-mail" />
                {site.email}
              </a>
            </dd>
          </div>
          <div>
            <dt className="small">Erreichbar</dt>
            <dd className="num closing-hours">
              Mo – Fr 07:00 – 17:00
              <br />
              Sa 07:00 – 12:00
            </dd>
          </div>
        </dl>
      </div>
    </section>
  );
}

export function SiteFooter() {
  return (
    <footer className="site-footer on-blue">
      <div className="wrap">
        <div className="footer-top grid">
          <div className="footer-brand">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={`${base}/brand/logo-primary-dark.svg`} alt={site.name} width={1201} height={424} loading="lazy" />
            <p className="footer-claim">{site.claim}</p>
          </div>
          <nav className="footer-col footer-services" aria-label="Leistungen">
            <p className="small">Leistungen</p>
            <ul>
              {services.map((service) => (
                <li key={service.slug}>
                  <Link href={`/leistungen/${service.slug}/`}>{service.title}</Link>
                </li>
              ))}
            </ul>
          </nav>
          <nav className="footer-col" aria-label="Seiten">
            <p className="small">Büro</p>
            <ul>
              {mainNav.map((item) => (
                <li key={item.href}>
                  <Link href={item.href}>{item.label}</Link>
                </li>
              ))}
              <li>
                <Link href="/impressum/">Impressum</Link>
              </li>
              <li>
                <Link href="/datenschutz/">Datenschutz</Link>
              </li>
            </ul>
          </nav>
          <address className="footer-col footer-address">
            <p className="small">Adresse</p>
            <p>
              {site.name}
              <br />
              {site.owner}
              <br />
              {site.street}
              <br />
              {site.zip} {site.city}
            </p>
            <p className="footer-social">
              <a href={site.social.instagram} target="_blank" rel="noopener noreferrer">
                Instagram
              </a>
              <a href={site.social.linkedin} target="_blank" rel="noopener noreferrer">
                LinkedIn
              </a>
              <a href={site.social.facebook} target="_blank" rel="noopener noreferrer">
                Facebook
              </a>
            </p>
          </address>
        </div>
        <div className="footer-bottom small">
          <p>
            © 2026 {site.name}. {site.titleDetail}.
          </p>
          <Link href={quoteHref()} className="text-link">
            Angebot anfragen <Arrow />
          </Link>
        </div>
      </div>
    </footer>
  );
}
