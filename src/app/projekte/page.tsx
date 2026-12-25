import type { Metadata } from "next";
import Image from "next/image";
import { projects } from "@/lib/projects";

export const metadata: Metadata = {
  title: "Vermessungsprojekte in Langen, Frankfurt und Hessen",
  description:
    "Abgeschlossene Vermessungsprojekte von LUMI: Absteckung, Bestandsaufnahme, Lageplan, Wohnfläche und Grenzanzeige in Langen, Frankfurt und der Region.",
  alternates: { canonical: "/projekte" },
};

export default function ProjectsPage() {
  return (
    <div className="shell py-16">
      <h1 className="text-[40px] leading-[1.08] md:text-[56px]">Projekte</h1>
      <p className="mt-6 max-w-2xl text-[18px]">
        Ein Auszug aus Aufträgen in Langen, Frankfurt, Darmstadt und der weiteren Region. Die Bilder zeigen die Art der Arbeit. Wo ein Projektfoto fehlt, steht eine Aufnahme aus dem Bestand des Büros oder eine sachliche Baustellenaufnahme.
      </p>
      <ul className="mt-12 grid gap-12 md:grid-cols-2">
        {projects.map((project) => (
          <li key={project.slug}>
            <div className="relative aspect-[4/3] bg-mist">
              <Image src={project.image} alt={project.title} fill className="object-cover" sizes="(min-width: 768px) 50vw, 100vw" />
            </div>
            <p className="mt-4 text-[14px] text-slate">
              {project.category} · {project.place}
            </p>
            <h2 className="mt-1 text-[24px]">{project.title}</h2>
            <p className="mt-2 text-[16px] text-slate">{project.text}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
