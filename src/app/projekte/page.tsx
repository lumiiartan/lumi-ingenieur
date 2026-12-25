import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { asset } from "@/lib/asset";
import { projects } from "@/lib/projects";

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
          Ein Auszug aus Aufträgen in Langen, Frankfurt, Darmstadt und der weiteren Region. Die Bilder zeigen die Art der Arbeit. Wo ein Projektfoto fehlt, steht eine Aufnahme aus dem Bestand des Büros oder eine sachliche Baustellenaufnahme.
        </p>
      </div>
      <ul>
        {projects.map((project, index) => (
          <li key={project.slug} id={project.slug} className="border-t border-white/10">
            <article className="frame grid gap-8 py-12 md:grid-cols-12 md:items-center">
              <div className={`relative overflow-hidden ${index % 2 === 0 ? "md:col-span-7" : "md:col-span-7 md:order-2"} aspect-[16/10]`}>
                <Image
                  src={asset(project.image)}
                  alt={project.title}
                  fill
                  className="object-cover"
                  sizes="(min-width: 768px) 58vw, 100vw"
                />
              </div>
              <div className="md:col-span-5">
                <p className="kicker text-slate">{project.category} · {project.place}</p>
                <h2 className="display mt-3 text-[32px] md:text-[42px]">{project.title}</h2>
                <p className="mt-4 text-[16px] leading-7 text-slate">{project.text}</p>
              </div>
            </article>
          </li>
        ))}
      </ul>
      <div className="frame py-16">
        <Link href="/kontakt" className="btn-signal">Eigenes Vorhaben anfragen</Link>
      </div>
    </div>
  );
}
