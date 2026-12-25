import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Über uns | Vermessungsbüro in Langen",
  description:
    "Ingenieur- und Vermessungsbüro LUMI in Langen, geleitet von Aziz Lumi, staatlich anerkannter Ingenieur. Vermessung für Bau, Planung und Bestand.",
  alternates: { canonical: "/ueber-uns" },
};

export default function AboutPage() {
  return (
    <div className="shell py-16">
      <h1 className="max-w-3xl text-[40px] leading-[1.08] md:text-[56px]">Über uns</h1>
      <p className="mt-6 max-w-2xl text-[18px]">
        Ingenieur- und Vermessungsbüro LUMI misst Grundstücke, Gebäude und Baustellen, damit Planung und Ausführung auf belastbaren Daten stehen.
      </p>
      <div className="relative mt-10 aspect-[16/8] bg-mist">
        <Image src="/photos/about.jpg" alt="Arbeit auf einer Baustelle" fill className="object-cover" sizes="100vw" priority />
      </div>

      <section className="mt-16 grid gap-10 md:grid-cols-12">
        <h2 className="text-[28px] md:col-span-4">Aziz Lumi</h2>
        <div className="md:col-span-7 md:col-start-6">
          <p className="text-[17px]">
            {site.owner} ist Inhaber des Büros und {site.titleDetail}. Er arbeitet seit über 10 Jahren als Vermessungsingenieur und Projektleiter.
          </p>
          <ul className="mt-6 space-y-2 text-[17px]">
            <li>Staatlich anerkannter Ingenieur nach dem Hessischen Ingenieurgesetz</li>
            <li>Über 10 Jahre Berufserfahrung</li>
            <li>Ingenieurvermessung im Hoch- und Tiefbau</li>
            <li>Tätig von Langen aus in Hessen und im Umkreis von Frankfurt</li>
          </ul>
        </div>
      </section>

      <section className="mt-16 max-w-2xl">
        <h2 className="text-[28px]">Das Büro</h2>
        <p className="mt-4 text-[17px]">
          LUMI wurde in Langen gegründet. Das Büro arbeitet für private Bauherren, Architekturbüros, Bauunternehmen und Kommunen. Ein Beispiel ist die Bestandsvermessung der Zimmerstraße im Auftrag des Magistrats der Stadt Langen.
        </p>
        <p className="mt-4 text-[17px]">
          Der Anspruch ist ein präzises Ergebnis, eine klare Erklärung und ein Termin, der gehalten wird. Die Messung erfolgt mit Totalstation, GNSS und Laserscanner. Ausgewertet wird in AutoCAD, BricsCAD und QGIS.
        </p>
        <Link href="/kontakt" className="mt-8 inline-flex h-12 items-center bg-deep px-5 text-white hover:bg-mid">
          Kontakt aufnehmen
        </Link>
      </section>
    </div>
  );
}
