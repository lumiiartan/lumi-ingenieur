import type { Metadata } from "next";
import Link from "next/link";
import { AreaMap } from "@/components/area-map";
import { Arrow, Kicker, pad } from "@/components/brand";
import { Page } from "@/components/page";
import { ClosingCta } from "@/components/site-footer";
import { cities, site } from "@/lib/catalog";
import { distanceKm } from "@/lib/geo";

export const metadata: Metadata = {
  title: "Einsatzgebiet | Vermessung im Umkreis von Frankfurt",
  description:
    "LUMI misst von Langen aus in Frankfurt, Darmstadt, Offenbach, Wiesbaden, Mainz, Hanau und im Umkreis von 200 Kilometern um Frankfurt.",
  alternates: { canonical: "/einsatzgebiet" },
};

export default function AreaPage() {
  const office = { lat: site.geo.lat, lng: site.geo.lng };
  return (
    <Page>
      <section className="page-hero" aria-labelledby="page-title">
        <div className="wrap grid">
          <div className="page-hero-title">
            <Kicker>Einsatzgebiet</Kicker>
            <h1 id="page-title">Von Langen aus im Rhein-Main-Gebiet.</h1>
          </div>
          <div className="page-hero-aside">
            <p className="lead">
              Das Büro sitzt in Langen. Der Schwerpunkt liegt im Rhein-Main-Gebiet. Darüber hinaus fährt LUMI Vorhaben im Umkreis von etwa 200 Kilometern um Frankfurt an,
              wenn Termin und Aufwand passen.
            </p>
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }} aria-label="Orte">
        <div className="wrap grid area-grid">
          <div className="area-copy">
            <ol className="city-list">
              {cities.map((city, index) => {
                const km = Math.round(distanceKm(office, city));
                return (
                  <li key={city.slug} data-reveal style={{ ["--i" as string]: index % 4 }}>
                    <Link href={`/einsatzgebiet/${city.slug}/`}>
                      <span className="num">{pad(index + 1)}</span>
                      <strong>{city.name}</strong>
                      <span className="city-km num">{city.slug === "langen" ? "Büro" : `${km} km`}</span>
                    </Link>
                  </li>
                );
              })}
            </ol>
            <p className="muted" style={{ marginTop: 32 }}>
              Weitere Orte im Umkreis, etwa Rüsselsheim, Dreieich, Neu-Isenburg oder Gemeinden im Odenwald und am Untermain, fragen Sie direkt an. Ein abgeschlossenes Projekt
              außerhalb des Kernraums ist die Umspannanlage in Ditzenbach.
            </p>
            <Link href="/projekte/umspannanlage-ditzenbach/" className="text-link" style={{ marginTop: 20 }}>
              Zum Projekt in Ditzenbach <Arrow />
            </Link>
          </div>
          <div className="area-figure" data-reveal>
            <AreaMap />
          </div>
        </div>
      </section>

      <ClosingCta title="Ihr Ort ist nicht dabei?" text="Fragen Sie direkt an. Im Umkreis von etwa 200 Kilometern um Frankfurt stimmen wir Anfahrt und Termin mit Ihnen ab." />
    </Page>
  );
}
