import type { Metadata } from "next";
import Link from "next/link";
import { ProjectArchive } from "@/components/project-archive";

export const metadata: Metadata = {
  title: "Vermessungsprojekte in Langen, Frankfurt und Hessen",
  description:
    "Abgeschlossene Vermessungsprojekte von LUMI: Absteckung, Bestandsaufnahme, Lageplan, Wohnfläche und Grenzanzeige in Langen, Frankfurt und der Region.",
  alternates: { canonical: "/projekte" },
};

export default function ProjectsPage() {
  return (
    <div className="pt-24">
      <div className="frame py-12">
        <p className="kicker text-signal">Projekte</p>
        <h1 className="display mt-4 text-[52px] md:text-[92px]">Ausgeführte Aufträge</h1>
        <p className="mt-6 max-w-2xl text-[18px] leading-7 text-slate">
          Ein Auszug aus Aufträgen in Langen, Frankfurt, Darmstadt und der weiteren Region. Filtern Sie nach Leistung, oder öffnen Sie einen Auftrag direkt. Die Bilder zeigen die Art der Arbeit. Wo ein Projektfoto fehlt, steht eine Aufnahme aus dem Bestand des Büros oder eine sachliche Baustellenaufnahme.
        </p>
      </div>
      <ProjectArchive />
      <div className="frame py-16">
        <Link href="/kontakt" className="btn-signal">Eigenes Vorhaben anfragen</Link>
      </div>
    </div>
  );
}
