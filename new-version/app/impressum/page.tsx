import type { Metadata } from "next";
import { Kicker } from "@/components/brand";
import { Page } from "@/components/page";
import { site } from "@/lib/catalog";

export const metadata: Metadata = {
  title: "Impressum",
  description: "Impressum des Ingenieur- und Vermessungsbüros LUMI in Langen.",
  alternates: { canonical: "/impressum" },
};

export default function ImprintPage() {
  return (
    <Page>
      <article className="page-hero">
        <div className="wrap">
          <Kicker>Rechtliches</Kicker>
          <h1>Impressum</h1>
          <div className="legal" style={{ marginTop: 48 }}>
            <h2>Angaben gemäß § 5 DDG</h2>
            <p>
              {site.name}
              <br />
              Inhaber: {site.owner}
              <br />
              {site.street}
              <br />
              {site.zip} {site.city}
              <br />
              {site.country}
            </p>
            <h2>Kontakt</h2>
            <p>
              Telefon: <a href={site.phoneHref}>{site.phone}</a>
              <br />
              E-Mail: <a href={`mailto:${site.email}`}>{site.email}</a>
              <br />
              Website: {site.url}
            </p>
            <h2>Umsatzsteuer-ID</h2>
            <p>Umsatzsteuer-Identifikationsnummer gemäß § 27a Umsatzsteuergesetz: {site.vatId}</p>
            <h2>Berufsrechtliche Regelungen</h2>
            <p>
              {site.owner} ist {site.titleDetail}. Zuständige Aufsichtsbehörde ist das Regierungspräsidium Darmstadt. Die berufsrechtlichen Regelungen sind über das
              Landesrecht Hessen einsehbar.
            </p>
            <h2>Streitschlichtung</h2>
            <p>
              Die Europäische Kommission stellt eine Plattform zur Online-Streitbeilegung bereit: https://ec.europa.eu/consumers/odr/. Wir sind nicht bereit oder verpflichtet,
              an Streitbeilegungsverfahren vor einer Verbraucherschlichtungsstelle teilzunehmen.
            </p>
            <h2>Haftung</h2>
            <p>
              Die Inhalte dieser Website wurden mit Sorgfalt erstellt. Für die Richtigkeit, Vollständigkeit und Aktualität können wir keine Gewähr übernehmen. Für Inhalte
              externer Links sind die jeweiligen Anbieter verantwortlich.
            </p>
            <p className="small stand">Stand: Dezember 2026</p>
          </div>
        </div>
      </article>
    </Page>
  );
}
