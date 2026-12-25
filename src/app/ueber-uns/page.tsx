import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { asset } from "@/lib/asset";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Über uns | Vermessungsbüro in Langen",
  description:
    "Ingenieur- und Vermessungsbüro LUMI in Langen, geleitet von Aziz Lumi, staatlich anerkannter Ingenieur. Vermessung für Bau, Planung und Bestand.",
  alternates: { canonical: "/ueber-uns" },
};

export default function AboutPage() {
  return (
    <div>
      <div className="frame py-28 md:py-36">
        <p className="kicker text-signal">Über uns</p>
        <h1 className="display mt-4 max-w-4xl text-[48px] md:text-[88px]">Vermessung mit klarer Verantwortung.</h1>
        <p className="mt-6 max-w-2xl text-[18px] leading-7 text-slate">
          Ingenieur- und Vermessungsbüro LUMI misst Grundstücke, Gebäude und Baustellen, damit Planung und Ausführung auf belastbaren Daten stehen.
        </p>
      </div>
      <div className="relative h-[280px] w-full md:h-auto md:aspect-[16/8]">
        <Image src={asset("/photos/p8.jpg")} alt="Totalstation in einer Industriehalle" fill className="object-cover" sizes="100vw" priority />
      </div>

      <div className="paper">
        <div className="frame py-20">
          <section className="grid gap-10 md:grid-cols-12">
            <h2 className="display text-[36px] md:col-span-4">Aziz Lumi</h2>
            <div className="md:col-span-7 md:col-start-6">
              <p className="text-[18px] leading-7">
                {site.owner} ist Inhaber des Büros und {site.titleDetail}. Er arbeitet seit über 10 Jahren als Vermessungsingenieur und Projektleiter.
              </p>
              <ul className="mt-8 space-y-3 text-[17px]">
                <li className="border-t border-[#080b10]/15 pt-3">Staatlich anerkannter Ingenieur nach dem Hessischen Ingenieurgesetz</li>
                <li className="border-t border-[#080b10]/15 pt-3">Über 10 Jahre Berufserfahrung</li>
                <li className="border-t border-[#080b10]/15 pt-3">Ingenieurvermessung im Hoch- und Tiefbau</li>
                <li className="border-t border-[#080b10]/15 pt-3">Tätig von Langen aus in Hessen und im Umkreis von Frankfurt</li>
              </ul>
            </div>
          </section>
        </div>
      </div>

      <div className="frame py-20">
        <section className="grid gap-10 md:grid-cols-12">
          <h2 className="display text-[36px] md:col-span-4">Das Büro</h2>
          <div className="md:col-span-7 md:col-start-6">
            <p className="text-[17px] leading-7 text-slate">
              LUMI wurde in Langen gegründet. Das Büro arbeitet für private Bauherren, Architekturbüros, Bauunternehmen und Kommunen. Ein Beispiel ist die Bestandsvermessung der Zimmerstraße im Auftrag des Magistrats der Stadt Langen.
            </p>
            <p className="mt-4 text-[17px] leading-7 text-slate">
              Der Anspruch ist ein präzises Ergebnis, eine klare Erklärung und ein Termin, der gehalten wird. Die Messung erfolgt mit Totalstation, GNSS und Laserscanner. Ausgewertet wird in AutoCAD, BricsCAD und QGIS.
            </p>
            <Link href="/kontakt" className="btn-signal mt-8">Kontakt aufnehmen</Link>
          </div>
        </section>
      </div>
    </div>
  );
}
