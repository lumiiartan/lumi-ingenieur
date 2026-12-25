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
    <div className="shell py-16 md:py-20">
      <p className="text-[14px] text-slate">Projekte</p>
      <h1 className="mt-3 text-[42px] leading-[1.02] md:text-[64px]">Ausgeführte Aufträge</h1>
      <p className="mt-6 max-w-2xl text-[18px] leading-7">
        Ein Auszug aus Aufträgen in Langen, Frankfurt, Darmstadt und der weiteren Region. Die Bilder zeigen die Art der Arbeit. Wo ein Projektfoto fehlt, steht eine Aufnahme aus dem Bestand des Büros oder eine sachliche Baustellenaufnahme.
      </p>
      <ul className="mt-14 grid gap-14 md:grid-cols-2">
        {projects.map((project, index) => (
          <li key={project.slug} id={project.slug} className={index === 0 ? "md:col-span-2" : ""}>
            <div className={`relative bg-mist ${index === 0 ? "aspect-[16/8]" : "aspect-[4/3]"}`}>
              <Image
                src={asset(project.image)}
                alt={project.title}
                fill
                className="object-cover"
                sizes={index === 0 ? "100vw" : "(min-width: 768px) 50vw, 100vw"}
              />
            </div>
            <p className="mt-4 text-[14px] text-slate">
              {project.category} · {project.place}
            </p>
            <h2 className="mt-1 text-[26px] md:text-[30px]">{project.title}</h2>
            <p className="mt-2 max-w-3xl text-[16px] leading-6 text-slate">{project.text}</p>
          </li>
        ))}
      </ul>
      <Link href="/kontakt" className="mt-16 inline-flex h-12 items-center bg-deep px-5 text-white transition-colors hover:bg-mid">
        Eigenes Vorhaben anfragen
      </Link>
    </div>
  );
}
