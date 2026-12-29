import type { Metadata } from "next";
import { Icon, Kicker, pad } from "@/components/brand";
import { ContourField } from "@/components/contour-field";
import { Page } from "@/components/page";
import { Photo } from "@/components/photo";
import { ClosingCta } from "@/components/site-footer";
import { site } from "@/lib/catalog";

export const metadata: Metadata = {
  title: "Über uns | Vermessungsbüro in Langen",
  description:
    "Ingenieur- und Vermessungsbüro LUMI in Langen, geleitet von Aziz Lumi, staatlich anerkannter Ingenieur. Vermessung für Bau, Planung und Bestand.",
  alternates: { canonical: "/ueber-uns" },
};

const cross = (
  <svg viewBox="0 0 12 12" aria-hidden="true">
    <path d="M0 6h12M6 0v12" stroke="currentColor" strokeWidth="1.4" />
  </svg>
);

// From the original About page: "ein präzises Ergebnis, eine klare Erklärung und ein Termin, der gehalten wird."
const principles = [
  { title: "Ein präzises Ergebnis", text: "Gemessen mit Totalstation, GNSS und Laserscanner, ausgewertet in AutoCAD, BricsCAD und QGIS." },
  { title: "Eine klare Erklärung", text: "Sie erfahren vorher, was gemessen wird, was Sie erhalten und wo die Grenzen der Leistung liegen." },
  { title: "Ein Termin, der gehalten wird", text: "Rückmeldung innerhalb von 24 Stunden, ein individuelles Angebot vor dem Termin und Ergebnisse im vereinbarten Format." },
];

export default function AboutPage() {
  return (
    <Page>
      <section className="page-hero" aria-labelledby="page-title">
        <ContourField className="page-hero-contours" opacity={0.8} seed={23} />
        <div className="wrap grid">
          <div className="page-hero-title">
            <Kicker>Über uns</Kicker>
            <h1 id="page-title">Vermessung mit klarer Verantwortung.</h1>
          </div>
          <div className="page-hero-aside">
            <p className="lead">
              Ingenieur- und Vermessungsbüro LUMI misst Grundstücke, Gebäude und Baustellen, damit Planung und Ausführung auf belastbaren Daten stehen.
            </p>
          </div>
        </div>
      </section>

      <div className="plate" data-reveal="image">
        <Photo name="p8" alt="Totalstation in einer Industriehalle" sizes="100vw" priority />
      </div>

      <section className="section split" aria-labelledby="owner-title">
        <div className="wrap grid">
          <div className="split-title">
            <Kicker>Inhaber</Kicker>
            <h2 id="owner-title" data-reveal>
              {site.owner}
            </h2>
          </div>
          <div className="split-body" data-reveal>
            <p className="lead">
              {site.owner} ist Inhaber des Büros und {site.titleDetail}. Er arbeitet seit über 10 Jahren als Vermessungsingenieur und Projektleiter.
            </p>
            <ul className="check-list">
              {[
                "Staatlich anerkannter Ingenieur nach dem Hessischen Ingenieurgesetz",
                "Über 10 Jahre Berufserfahrung",
                "Ingenieurvermessung im Hoch- und Tiefbau",
                "Tätig von Langen aus in Hessen und im Umkreis von Frankfurt",
              ].map((item) => (
                <li key={item}>
                  {cross}
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="section on-blue" aria-labelledby="principles-title">
        <div className="wrap">
          <div className="section-head grid">
            <div className="section-head-title">
              <Kicker>Anspruch</Kicker>
              <h2 id="principles-title" data-reveal>
                Drei Dinge, auf die Sie sich verlassen können.
              </h2>
            </div>
          </div>
          <ol className="principles">
            {principles.map((item, index) => (
              <li key={item.title} data-reveal style={{ ["--i" as string]: index }}>
                <span className="num">{pad(index + 1)}</span>
                <h3>{item.title}</h3>
                <p className="muted">{item.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section split" aria-labelledby="office-title">
        <div className="wrap grid">
          <div className="split-title">
            <Kicker>Das Büro</Kicker>
            <h2 id="office-title" data-reveal>
              Gegründet in Langen.
            </h2>
          </div>
          <div className="split-body muted" data-reveal>
            <p>
              LUMI wurde in Langen gegründet. Das Büro arbeitet für private Bauherren, Architekturbüros, Bauunternehmen und Kommunen. Ein Beispiel ist die
              Bestandsvermessung der Zimmerstraße im Auftrag des Magistrats der Stadt Langen.
            </p>
            <p>
              Der Anspruch ist ein präzises Ergebnis, eine klare Erklärung und ein Termin, der gehalten wird. Die Messung erfolgt mit Totalstation, GNSS und Laserscanner.
              Ausgewertet wird in AutoCAD, BricsCAD und QGIS.
            </p>
          </div>
        </div>
      </section>

      <section className="section on-mist" aria-labelledby="tools-title">
        <div className="wrap">
          <div className="section-head grid">
            <div className="section-head-title">
              <Kicker>Ausrüstung und Auswertung</Kicker>
              <h2 id="tools-title" data-reveal>
                Vom Messpunkt in Ihr Planungsprogramm.
              </h2>
            </div>
          </div>
          <div className="equipment">
            <div data-reveal>
              <Icon name="vermessung" />
              <h3>Messung</h3>
              <ul>
                <li>Totalstation</li>
                <li>GNSS</li>
                <li>Laserscanner</li>
              </ul>
            </div>
            <div data-reveal style={{ ["--i" as string]: 1 }}>
              <Icon name="lageplan" />
              <h3>Auswertung</h3>
              <ul>
                <li>AutoCAD</li>
                <li>BricsCAD</li>
                <li>QGIS</li>
              </ul>
            </div>
            <div data-reveal style={{ ["--i" as string]: 2 }}>
              <Icon name="dokument" />
              <h3>Übergabe</h3>
              <ul>
                <li>PDF</li>
                <li>DWG und DXF</li>
                <li>Koordinatenlisten und Protokolle</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <ClosingCta />
    </Page>
  );
}
