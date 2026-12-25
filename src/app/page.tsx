import Image from "next/image";
import Link from "next/link";
import { ContactForm } from "@/components/contact-form";
import { Reveal } from "@/components/reveal";
import { ServiceRows } from "@/components/service-rows";
import { projects } from "@/lib/projects";
import { reviews } from "@/lib/reviews";
import { services } from "@/lib/services";
import { asset } from "@/lib/asset";
import { site } from "@/lib/site";

const groups = [
  {
    label: "Bauausführung",
    text: "Achsen, Höhen und Trassen auf der Baustelle.",
    slugs: ["hochbau", "tiefbau", "absteckung"],
  },
  {
    label: "Bestand und Planung",
    text: "Aufnahme, Plan und Punktwolke als Grundlage.",
    slugs: ["lageplan", "bestandsvermessung", "3d-laserscanning"],
  },
  {
    label: "Grundstück und Fläche",
    text: "Grenzverlauf zeigen und Wohnfläche berechnen.",
    slugs: ["grenzanzeigen", "wohnflaechenberechnung"],
  },
];

const strengths = [
  {
    title: "Staatlich anerkannter Ingenieur",
    text: "Das Büro wird von Aziz Lumi geführt. Er ist staatlich anerkannter Ingenieur nach dem Hessischen Ingenieurgesetz.",
  },
  {
    title: "Über 10 Jahre Erfahrung",
    text: "Aziz Lumi arbeitet seit über 10 Jahren als Vermessungsingenieur und Projektleiter.",
  },
  {
    title: "Büro in Langen",
    text: "Von der Südlichen Ringstraße aus betreut LUMI Vorhaben in Frankfurt, im Rhein-Main-Gebiet und im Umkreis von etwa 200 km.",
  },
  {
    title: "Messung und Plan aus einer Hand",
    text: "Totalstation, GNSS und Laserscanner liefern die Grundlage. Die Ergebnisse gehen als PDF und in den gängigen CAD-Formaten an Planung und Baustelle.",
  },
];

export default function HomePage() {
  const featured = projects.slice(0, 3);

  return (
    <>
      <section className="grid lg:grid-cols-2 lg:items-stretch">
        <div className="flex flex-col justify-end px-5 py-14 md:px-16 lg:py-24 lg:pr-16 lg:pl-[max(4rem,calc((100vw-1180px)/2))]">
          <div className="hero-enter max-w-xl">
            <p className="flex items-center gap-3 text-[14px] tracking-[0.08em] text-slate">
              <span className="inline-block h-px w-8 bg-signal" aria-hidden="true" />
              Ingenieur- und Vermessungsbüro in Langen
            </p>
            <h1 className="mt-6 text-[52px] leading-[0.94] tracking-[-0.035em] md:text-[80px]">
              Auf den Punkt
              <br />
              genau.
            </h1>
            <p className="mt-6 max-w-lg text-[18px] leading-7 text-ink md:text-[20px]">
              LUMI misst Grundstücke, Gebäude und Baustellen und liefert die Pläne, Höhen und Protokolle für Planung und Ausführung.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/leistungen" className="inline-flex h-12 items-center bg-deep px-5 text-[16px] text-white transition-colors hover:bg-mid">
                Leistungen ansehen
              </Link>
              <Link href="/kontakt" className="inline-flex h-12 items-center border border-deep px-5 text-[16px] text-deep transition-colors hover:bg-mist">
                Kontakt aufnehmen
              </Link>
            </div>
          </div>
        </div>
        <div className="hero-image relative min-h-[320px] bg-mist lg:min-h-[640px]">
          <Image
            src={asset("/photos/bestand2.jpg")}
            alt="Totalstation bei einer Vermessung im Straßenraum"
            fill
            priority
            className="object-cover object-[center_42%]"
            sizes="(min-width: 1024px) 50vw, 100vw"
          />
        </div>
      </section>

      <section id="leistungen" className="border-t border-stone">
        <div className="shell py-16 md:py-24">
          <Reveal>
            <p className="text-[14px] text-slate">01 — Leistungen</p>
            <h2 className="mt-3 max-w-3xl text-[36px] leading-[1.02] md:text-[60px]">Acht Leistungen, klar getrennt nach Aufgabe.</h2>
            <p className="mt-5 max-w-2xl text-[18px] leading-7 text-ink">
              Jede Leistung hat eine eigene Seite mit Ablauf, Ergebnis und den Grenzen dessen, was das Büro ausführt.
            </p>
          </Reveal>

          <div className="mt-16 space-y-20">
            {groups.map((group, groupIndex) => {
              const items = group.slugs
                .map((slug) => services.find((service) => service.slug === slug))
                .filter((service) => service !== undefined);
              const startIndex = groups.slice(0, groupIndex).reduce((sum, item) => sum + item.slugs.length, 0);
              return (
                <div key={group.label}>
                  <Reveal className="mb-2 flex flex-col gap-2 border-b border-deep pb-4 md:flex-row md:items-end md:justify-between">
                    <h3 className="text-[22px] md:text-[28px]">{group.label}</h3>
                    <p className="text-[15px] text-slate">{group.text}</p>
                  </Reveal>
                  <ServiceRows services={items} startIndex={startIndex} />
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-mist">
        <div className="shell grid items-center gap-10 py-16 md:grid-cols-12 md:py-24">
          <Reveal className="relative aspect-[4/5] overflow-hidden bg-white md:col-span-5">
            <Image
              src={asset("/photos/p8.jpg")}
              alt="Totalstation in einer Industriehalle"
              fill
              className="object-cover"
              sizes="(min-width: 768px) 40vw, 100vw"
            />
          </Reveal>
          <Reveal className="md:col-span-6 md:col-start-7">
            <p className="text-[14px] text-slate">02 — Über uns</p>
            <h2 className="mt-3 text-[36px] leading-[1.02] md:text-[48px]">Vermessung für Planung und Baustelle.</h2>
            <p className="mt-6 text-[18px] leading-7">
              Ingenieur- und Vermessungsbüro LUMI sitzt in Langen. Das Büro arbeitet für private Bauherren, Architekturbüros, Bauunternehmen und Kommunen.
            </p>
            <p className="mt-4 text-[18px] leading-7">
              {site.owner} ist Inhaber und staatlich anerkannter Ingenieur. Seit über 10 Jahren arbeitet er als Vermessungsingenieur und Projektleiter.
            </p>
            <p className="mt-4 text-[18px] leading-7">
              Gemessen wird mit Totalstation, GNSS und Laserscanner. Ausgewertet wird in AutoCAD, BricsCAD und QGIS.
            </p>
            <Link href="/ueber-uns" className="mt-6 inline-block text-deep underline-offset-4 hover:underline">
              Über das Büro
            </Link>
          </Reveal>
        </div>
      </section>

      <section className="shell py-16 md:py-24">
        <Reveal className="flex items-end justify-between gap-4">
          <div>
            <p className="text-[14px] text-slate">03 — Projekte</p>
            <h2 className="mt-3 text-[36px] md:text-[48px]">Ausgeführte Aufträge</h2>
          </div>
          <Link href="/projekte" className="text-[15px] text-deep underline-offset-4 hover:underline">
            Alle Projekte
          </Link>
        </Reveal>
        <ul className="mt-10 grid gap-10 md:grid-cols-2">
          {featured.map((project, index) => (
            <li key={project.slug} className={index === 0 ? "md:col-span-2" : ""}>
              <Reveal>
                <Link href={`/projekte#${project.slug}`} className="group block">
                  <div className={`relative overflow-hidden bg-mist ${index === 0 ? "aspect-[16/8]" : "aspect-[4/3]"}`}>
                    <Image
                      src={asset(project.image)}
                      alt={project.title}
                      fill
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                      sizes={index === 0 ? "100vw" : "(min-width: 768px) 50vw, 100vw"}
                    />
                  </div>
                  <p className="mt-4 text-[14px] text-slate">
                    {project.category} · {project.place}
                  </p>
                  <h3 className="mt-1 text-[24px] md:text-[28px]">{project.title}</h3>
                  <p className="mt-2 max-w-3xl text-[16px] leading-6 text-slate">{project.text}</p>
                </Link>
              </Reveal>
            </li>
          ))}
        </ul>
      </section>

      <section className="border-t border-stone">
        <div className="shell py-16 md:py-24">
          <Reveal>
            <p className="text-[14px] text-slate">04 — Warum LUMI</p>
            <h2 className="mt-3 max-w-2xl text-[36px] md:text-[48px]">Was das Büro auszeichnet</h2>
          </Reveal>
          <ul className="mt-12 grid gap-x-12 gap-y-10 md:grid-cols-2">
            {strengths.map((item, index) => (
              <li key={item.title}>
                <Reveal>
                  <p className="text-[14px] text-slate">{String(index + 1).padStart(2, "0")}</p>
                  <h3 className="mt-2 text-[24px]">{item.title}</h3>
                  <p className="mt-3 max-w-md text-[16px] leading-6 text-slate">{item.text}</p>
                </Reveal>
              </li>
            ))}
          </ul>
          <Reveal className="mt-16 border-t border-stone pt-10">
            <p className="text-[14px] text-slate">Stimmen aus den Google-Bewertungen</p>
            <ul className="mt-8 grid gap-10 md:grid-cols-2">
              {reviews.map((review) => (
                <li key={review.name}>
                  <p className="text-[18px] leading-7">{review.text}</p>
                  <p className="mt-3 text-[14px] text-slate">
                    {review.name}, {review.date}
                  </p>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      <section className="bg-deep text-white">
        <div className="shell grid gap-12 py-16 md:grid-cols-12 md:py-24">
          <Reveal className="md:col-span-5">
            <p className="text-[14px] text-sky">05 — Kontakt</p>
            <h2 className="mt-3 text-[36px] text-white md:text-[48px]">Was sollen wir für Sie messen?</h2>
            <p className="mt-5 max-w-md text-[17px] leading-7 text-sky">
              Schreiben Sie das Vorhaben und die Adresse. Wir melden uns innerhalb von 24 Stunden.
            </p>
            <dl className="mt-8 space-y-4 text-[16px]">
              <div>
                <dt className="text-sky">Telefon</dt>
                <dd>
                  <a href={site.phoneHref} className="underline-offset-4 hover:underline">
                    {site.phone}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="text-sky">E-Mail</dt>
                <dd>
                  <a href={`mailto:${site.email}`} className="underline-offset-4 hover:underline">
                    {site.email}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="text-sky">Büro</dt>
                <dd>
                  {site.street}
                  <br />
                  {site.zip} {site.city}
                </dd>
              </div>
              <div>
                <dt className="text-sky">Zeiten</dt>
                <dd>
                  {site.hours.map((row) => (
                    <p key={row.days}>
                      {row.days}: {row.time}
                    </p>
                  ))}
                </dd>
              </div>
            </dl>
          </Reveal>
          <div className="bg-white p-6 text-ink md:col-span-6 md:col-start-7 md:p-8">
            <ContactForm />
          </div>
        </div>
      </section>
    </>
  );
}
