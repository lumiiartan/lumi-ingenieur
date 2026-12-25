import type { Metadata } from "next";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Impressum",
  description: "Impressum des Ingenieur- und Vermessungsbüros LUMI in Langen.",
  alternates: { canonical: "/impressum" },
  robots: { index: true, follow: true },
};

export default function ImprintPage() {
  return (
    <article className="shell max-w-3xl py-28 md:py-36">
      <h1 className="display text-[48px] md:text-[72px]">Impressum</h1>
      <h2 className="mt-12 text-[24px]">Angaben gemäß § 5 DDG</h2>
      <p className="mt-4 text-slate">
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
      <h2 className="mt-10 text-[24px]">Kontakt</h2>
      <p className="mt-4 text-slate">
        Telefon: <a href={site.phoneHref}>{site.phone}</a>
        <br />
        E-Mail: <a href={`mailto:${site.email}`}>{site.email}</a>
        <br />
        Website: {site.url}
      </p>
      <h2 className="mt-10 text-[24px]">Umsatzsteuer-ID</h2>
      <p className="mt-4 text-slate">
        Umsatzsteuer-Identifikationsnummer gemäß § 27a Umsatzsteuergesetz: {site.vatId}
      </p>
      <h2 className="mt-10 text-[24px]">Berufsrechtliche Regelungen</h2>
      <p className="mt-4 text-slate">
        {site.owner} ist {site.titleDetail}. Zuständige Aufsichtsbehörde ist das Regierungspräsidium Darmstadt. Die berufsrechtlichen Regelungen sind über das Landesrecht Hessen einsehbar.
      </p>
      <h2 className="mt-10 text-[24px]">Streitschlichtung</h2>
      <p className="mt-4 text-slate">
        Die Europäische Kommission stellt eine Plattform zur Online-Streitbeilegung bereit: https://ec.europa.eu/consumers/odr/. Wir sind nicht bereit oder verpflichtet, an Streitbeilegungsverfahren vor einer Verbraucherschlichtungsstelle teilzunehmen.
      </p>
      <h2 className="mt-10 text-[24px]">Haftung</h2>
      <p className="mt-4 text-slate">
        Die Inhalte dieser Website wurden mit Sorgfalt erstellt. Für die Richtigkeit, Vollständigkeit und Aktualität können wir keine Gewähr übernehmen. Für Inhalte externer Links sind die jeweiligen Anbieter verantwortlich.
      </p>
      <p className="mt-8 text-[14px] text-slate">Stand: Dezember 2026</p>
    </article>
  );
}
