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
      <div className="shell py-16 md:py-20">
        <p className="text-[14px] text-slate">Über uns</p>
        <h1 className="mt-3 max-w-3xl text-[42px] leading-[1.02] md:text-[64px]">Vermessung mit klarer Verantwortung.</h1>
        <p className="mt-6 max-w-2xl text-[18px] leading-7">
          Ingenieur- und Vermessungsbüro LUMI misst Grundstücke, Gebäude und Baustellen, damit Planung und Ausführung auf belastbaren Daten stehen.
        </p>
      </div>
      <div className="relative aspect-[16/8] bg-mist">
        <Image src={asset("/photos/p8.jpg")} alt="Totalstation in einer Industriehalle" fill className="object-cover" sizes="100vw" priority />
      </div>

      <div className="shell py-16 md:py-20">
        <section className="grid gap-10 md:grid-cols-12">
          <h2 className="text-[28px] md:col-span-4">Aziz Lumi</h2>
          <div className="md:col-span-7 md:col-start-6">
            <p className="text-[18px] leading-7">
              {site.owner} ist Inhaber des Büros und {site.titleDetail}. Er arbeitet seit über 10 Jahren als Vermessungsingenieur und Projektleiter.
            </p>
            <ul className="mt-8 space-y-3 text-[17px]">
              <li className="border-t border-stone pt-3">Staatlich anerkannter Ingenieur nach dem Hessischen Ingenieurgesetz</li>
              <li className="border-t border-stone pt-3">Über 10 Jahre Berufserfahrung</li>
              <li className="border-t border-stone pt-3">Ingenieurvermessung im Hoch- und Tiefbau</li>
              <li className="border-t border-stone pt-3">Tätig von Langen aus in Hessen und im Umkreis von Frankfurt</li>
            </ul>
          </div>
        </section>

        <section className="mt-16 grid gap-10 md:grid-cols-12">
          <h2 className="text-[28px] md:col-span-4">Das Büro</h2>
          <div className="md:col-span-7 md:col-start-6">
            <p className="text-[17px] leading-7">
              LUMI wurde in Langen gegründet. Das Büro arbeitet für private Bauherren, Architekturbüros, Bauunternehmen und Kommunen. Ein Beispiel ist die Bestandsvermessung der Zimmerstraße im Auftrag des Magistrats der Stadt Langen.
            </p>
            <p className="mt-4 text-[17px] leading-7">
              Der Anspruch ist ein präzises Ergebnis, eine klare Erklärung und ein Termin, der gehalten wird. Die Messung erfolgt mit Totalstation, GNSS und Laserscanner. Ausgewertet wird in AutoCAD, BricsCAD und QGIS.
            </p>
            <Link href="/kontakt" className="mt-8 inline-flex h-12 items-center bg-deep px-5 text-white transition-colors hover:bg-mid">
              Kontakt aufnehmen
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
