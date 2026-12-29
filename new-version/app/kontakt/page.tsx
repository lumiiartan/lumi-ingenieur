import type { Metadata } from "next";
import { Arrow, Icon, Kicker, WhatsAppGlyph } from "@/components/brand";
import { ContourField } from "@/components/contour-field";
import { Page } from "@/components/page";
import { QuoteForm } from "@/components/quote-form";
import { services, site } from "@/lib/catalog";
import { whatsappEnabled, whatsappHref } from "@/lib/contact";

export const metadata: Metadata = {
  title: "Kontakt | Vermessungsbüro Langen",
  description:
    "Kontakt zum Ingenieur- und Vermessungsbüro LUMI in Langen. Telefon, E-Mail und Anfrageformular. Antwort innerhalb von 24 Stunden.",
  alternates: { canonical: "/kontakt" },
};

const cross = (
  <svg viewBox="0 0 12 12" aria-hidden="true">
    <path d="M0 6h12M6 0v12" stroke="currentColor" strokeWidth="1.4" />
  </svg>
);

export default function ContactPage() {
  const mapsHref = `https://www.openstreetmap.org/?mlat=${site.geo.lat}&mlon=${site.geo.lng}#map=17/${site.geo.lat}/${site.geo.lng}`;

  return (
    <Page>
      <section className="page-hero" aria-labelledby="page-title">
        <ContourField className="page-hero-contours" opacity={0.8} seed={41} />
        <div className="wrap grid">
          <div className="page-hero-title">
            <Kicker>Kontakt</Kicker>
            <h1 id="page-title">Was sollen wir für Sie messen?</h1>
          </div>
          <div className="page-hero-aside">
            <p className="lead">Schreiben Sie uns das Vorhaben und die Adresse. Wir melden uns innerhalb von 24 Stunden.</p>
          </div>
        </div>
      </section>

      <section className="wrap" aria-label="Direkter Kontakt">
        <div className="channels">
          <a href={site.phoneHref} className="channel" data-reveal>
            <Icon name="telefon" />
            <span>
              <span className="channel-label small">Anrufen · Mo – Fr 07 – 17 Uhr, Sa 07 – 12 Uhr</span>
              <span className="channel-value num">
                {site.phone}
                <Arrow />
              </span>
            </span>
          </a>
          {whatsappEnabled ? (
            <a href={whatsappHref()} className="channel" target="_blank" rel="noopener noreferrer" data-reveal style={{ ["--i" as string]: 1 }}>
              <WhatsAppGlyph />
              <span>
                <span className="channel-label small">WhatsApp · Fotos und Pläne direkt senden</span>
                <span className="channel-value">
                  Nachricht schreiben
                  <Arrow />
                </span>
              </span>
            </a>
          ) : null}
          <a href={`mailto:${site.email}`} className="channel" data-reveal style={{ ["--i" as string]: 2 }}>
            <Icon name="e-mail" />
            <span>
              <span className="channel-label small">E-Mail · Unterlagen als Anhang</span>
              <span className="channel-value">
                {site.email}
                <Arrow />
              </span>
            </span>
          </a>
        </div>
      </section>

      <section className="section" aria-labelledby="form-title">
        <div className="wrap grid contact-grid">
          <aside className="contact-aside">
            <Kicker>Anfrage</Kicker>
            <h2 id="form-title" className="h3" style={{ fontSize: "clamp(28px, 3vw, 44px)", lineHeight: 1.08, letterSpacing: "-0.02em" }}>
              In zwei Minuten zum Angebot.
            </h2>
            <div className="helpful">
              <h3>Hilfreich für ein schnelles Angebot</h3>
              <ul className="when-list" style={{ marginTop: 0 }}>
                {["Adresse oder Flurstück", "Vorhandene Pläne, zum Beispiel Flurkarte oder Bauplan", "Wofür das Ergebnis gebraucht wird", "Gewünschter Termin"].map((item) => (
                  <li key={item}>
                    {cross}
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <dl style={{ marginTop: 40 }}>
              <div>
                <dt className="small">Adresse</dt>
                <dd>
                  {site.name}
                  <br />
                  {site.owner}
                  <br />
                  {site.street}
                  <br />
                  {site.zip} {site.city}
                  <br />
                  <a href={mapsHref} target="_blank" rel="noopener noreferrer" style={{ display: "inline-block", marginTop: 8 }}>
                    Auf der Karte öffnen
                  </a>
                </dd>
              </div>
              <div>
                <dt className="small">Öffnungszeiten</dt>
                <dd className="num">
                  {site.hours.map((row) => (
                    <span key={row.days} style={{ display: "block" }}>
                      {row.days}: {row.time}
                    </span>
                  ))}
                </dd>
              </div>
            </dl>
          </aside>
          <div className="contact-form-wrap">
            <QuoteForm services={services.map(({ slug, title }) => ({ slug, title }))} />
          </div>
        </div>
      </section>
    </Page>
  );
}
