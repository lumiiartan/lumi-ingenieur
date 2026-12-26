import Image from "next/image";
import Link from "next/link";
import { ContactForm } from "@/components/contact-form";
import { ProjectShowcase } from "@/components/project-showcase";
import { Reveal } from "@/components/reveal";
import { ServiceStage } from "@/components/service-stage";
import { TerrainCanvas } from "@/components/terrain-canvas";
import { reviews } from "@/lib/reviews";
import { services } from "@/lib/services";
import { asset } from "@/lib/asset";
import { site } from "@/lib/site";

const strengths = [
  ["01", "Staatlich anerkannter Ingenieur", "Aziz Lumi führt das Büro und ist staatlich anerkannter Ingenieur nach dem Hessischen Ingenieurgesetz."],
  ["02", "Über 10 Jahre Erfahrung", "Seit über 10 Jahren arbeitet er als Vermessungsingenieur und Projektleiter."],
  ["03", "Büro in Langen", "Von der Südlichen Ringstraße aus betreut LUMI Frankfurt, das Rhein-Main-Gebiet und etwa 200 km Umkreis."],
  ["04", "Messung und Plan", "Totalstation, GNSS und Laserscanner. Ergebnisse als PDF und in den gängigen CAD-Formaten."],
] as const;

export default function HomePage() {
  const names = [...services, ...services];

  return (
    <>
      <section className="relative min-h-screen overflow-hidden">
        <Image
          src={asset("/photos/bestand2.jpg")}
          alt="Totalstation von LUMI an einer Kreuzung"
          fill
          priority
          className="hero-photo object-cover object-[70%_center]"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-[#01285f]/48" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#01285f] via-[#01285f]/70 to-[#01285f]/20" />
        <TerrainCanvas />
        <div className="frame relative flex min-h-screen flex-col justify-end pb-14 pt-32">
          <p className="kicker text-slate">Ingenieur- und Vermessungsbüro · Langen</p>
          <h1 className="display mt-6 max-w-5xl text-[clamp(52px,11vw,132px)] text-[#ffffff]">
            <span className="hero-line"><span>Auf den Punkt</span></span>
            <span className="hero-line"><span>genau.</span></span>
          </h1>
          <div className="mt-8 flex max-w-4xl flex-col gap-8 md:flex-row md:items-end md:justify-between">
            <p className="max-w-md text-[18px] leading-7 text-slate">
              LUMI misst Grundstücke, Gebäude und Baustellen und liefert die Pläne, Höhen und Protokolle für Planung und Ausführung.
            </p>
            <div className="flex flex-wrap gap-3 md:justify-end">
              <Link href="/leistungen" className="btn-signal">Leistungen ansehen</Link>
              <Link href="/kontakt" className="btn-ghost border-white/50">Kontakt</Link>
            </div>
          </div>
          <p className="mt-10 max-w-full text-[13px] tracking-[0.14em] text-slate">
            {site.geo.lat.toFixed(4)}° N · {site.geo.lng.toFixed(4)}° O · {site.street}
          </p>
        </div>
      </section>

      <div className="overflow-hidden border-y border-white/10 py-4" aria-hidden="true">
        <div className="marquee text-[14px] tracking-[0.16em] text-slate uppercase">
          {names.map((service, index) => (
            <span key={`${service.slug}-${index}`}>{service.title}</span>
          ))}
        </div>
      </div>

      <ServiceStage />

      <section className="paper">
        <div className="frame grid gap-10 py-24 md:grid-cols-12">
          <p className="kicker text-deep md:col-span-3">Über uns</p>
          <Reveal className="md:col-span-8">
            <h2 className="display text-[42px] md:text-[72px]">Vermessung für Planung und Baustelle.</h2>
            <p className="mt-6 max-w-2xl text-[18px] leading-7">
              Ingenieur- und Vermessungsbüro LUMI sitzt in Langen und arbeitet für private Bauherren, Architekturbüros, Bauunternehmen und Kommunen. {site.owner} ist Inhaber und staatlich anerkannter Ingenieur.
            </p>
            <Link href="/ueber-uns" className="mt-6 inline-block text-deep underline underline-offset-4">
              Über das Büro
            </Link>
          </Reveal>
        </div>
      </section>

      <ProjectShowcase />

      <section className="border-t border-white/10 py-24">
        <div className="frame">
          <p className="kicker text-signal">Warum LUMI</p>
          <ul className="mt-10 grid gap-8 md:grid-cols-2">
            {strengths.map(([index, title, text]) => (
              <li key={title} className="border-t border-white/10 pt-5">
                <p className="text-[13px] text-signal">{index}</p>
                <h3 className="mt-2 text-[28px]">{title}</h3>
                <p className="mt-3 max-w-md text-[16px] text-slate">{text}</p>
              </li>
            ))}
          </ul>
          <ul className="mt-16 grid gap-8 md:grid-cols-2">
            {reviews.map((review) => (
              <li key={review.name} className="border-t border-white/10 pt-5">
                <p className="text-[18px] leading-7">{review.text}</p>
                <p className="mt-3 text-[14px] text-slate">{review.name}, {review.date}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="paper">
        <div className="frame grid gap-12 py-24 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="kicker text-deep">Kontakt</p>
            <h2 className="display mt-3 text-[42px] md:text-[64px]">Was sollen wir für Sie messen?</h2>
            <p className="mt-5 max-w-md text-[17px] leading-7">Schreiben Sie das Vorhaben und die Adresse. Wir melden uns innerhalb von 24 Stunden.</p>
            <p className="mt-8 text-[16px]">
              <a href={site.phoneHref}>{site.phone}</a><br />
              <a href={`mailto:${site.email}`}>{site.email}</a><br />
              {site.street}, {site.zip} {site.city}
            </p>
          </div>
          <div className="md:col-span-6 md:col-start-7">
            <ContactForm />
          </div>
        </div>
      </section>
    </>
  );
}
