import Image from "next/image";
import Link from "next/link";
import { projects } from "@/lib/projects";
import { reviews } from "@/lib/reviews";
import { services } from "@/lib/services";
import { site } from "@/lib/site";

export default function HomePage() {
  return (
    <>
      <section className="shell grid gap-10 py-16 md:grid-cols-12 md:items-end md:py-24">
        <div className="md:col-span-7">
          <h1 className="text-[46px] leading-[1.04] tracking-[-0.022em] md:text-[72px]">
            Auf den Punkt
            <br />
            genau.
          </h1>
        </div>
        <div className="md:col-span-5">
          <p className="max-w-md text-[18px] text-ink">
            lumi ist ein Ingenieur- und Vermessungsbüro in Langen. Wir messen, was gebaut wird, und liefern die Pläne dazu.
          </p>
          <Link
            href="/kontakt"
            className="mt-6 inline-flex h-12 items-center bg-deep px-5 text-[16px] text-white hover:bg-mid"
          >
            Vermessung anfragen
          </Link>
        </div>
      </section>

      <section className="relative h-[52vw] min-h-[240px] max-h-[560px] w-full">
        <Image
          src="/brand/contours.jpg"
          alt="Höhenlinien eines Geländes mit einem markierten Messpunkt"
          fill
          priority
          className="object-cover object-top"
          sizes="100vw"
        />
      </section>

      <section className="shell py-20">
        <h2 className="text-[30px] md:text-[40px]">Vom ersten Punkt bis zum fertigen Plan.</h2>
        <ul className="mt-10 grid gap-8 md:grid-cols-2">
          {services.map((service) => (
            <li key={service.slug} className="border-t border-stone pt-4">
              <Link href={`/leistungen/${service.slug}`} className="group block">
                <h3 className="text-[22px] group-hover:text-mid">{service.title}</h3>
                <p className="mt-2 max-w-md text-[16px] text-slate">{service.summary}</p>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="bg-mist">
        <div className="shell grid gap-10 py-20 md:grid-cols-12">
          <h2 className="text-[30px] md:col-span-4 md:text-[40px]">So läuft ein Auftrag ab.</h2>
          <ol className="space-y-6 md:col-span-7 md:col-start-6">
            {[
              ["1", "Anfrage", "Sie beschreiben das Vorhaben und senden Pläne oder die Adresse des Grundstücks."],
              ["2", "Angebot", "Sie erhalten ein Angebot mit Leistung, Termin und Unterlagen."],
              ["3", "Messung", "Vor Ort werden die vereinbarten Punkte, Höhen oder Flächen aufgenommen."],
              ["4", "Übergabe", "Sie erhalten Plan, Protokoll oder Berechnung im vereinbarten Format."],
            ].map(([n, title, text]) => (
              <li key={n} className="grid grid-cols-[32px_1fr] gap-4 border-t border-stone pt-4">
                <span className="text-deep">{n}</span>
                <div>
                  <h3 className="text-[20px]">{title}</h3>
                  <p className="mt-1 text-[16px] text-slate">{text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="shell py-20">
        <div className="flex items-end justify-between gap-4">
          <h2 className="text-[30px] md:text-[40px]">Ausgewählte Projekte</h2>
          <Link href="/projekte" className="text-[15px] text-deep underline-offset-4 hover:underline">
            Alle Projekte
          </Link>
        </div>
        <ul className="mt-10 grid gap-8 md:grid-cols-2">
          {projects.slice(0, 4).map((project) => (
            <li key={project.slug}>
              <div className="relative aspect-[4/3] bg-mist">
                <Image src={project.image} alt={project.title} fill className="object-cover" sizes="(min-width: 768px) 50vw, 100vw" />
              </div>
              <p className="mt-3 text-[14px] text-slate">{project.category}</p>
              <h3 className="mt-1 text-[22px]">{project.title}</h3>
              <p className="mt-2 text-[16px] text-slate">{project.text}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="shell grid gap-10 py-8 pb-20 md:grid-cols-2">
        <div>
          <h2 className="text-[30px]">Geräte und Auswertung</h2>
          <p className="mt-4 text-[17px] text-ink">
            Für die Messung setzt LUMI Totalstation, GNSS und 3D-Laserscanner ein, unter anderem von Leica Geosystems und Emlid. Die Auswertung erfolgt in AutoCAD, BricsCAD und QGIS. Die Ergebnisse gehen als PDF und in den gängigen CAD-Formaten an Planung und Baustelle.
          </p>
          <p className="mt-4 text-[17px] text-ink">
            Das Büro wird von {site.owner} geleitet. Er ist staatlich anerkannter Ingenieur und arbeitet seit über 10 Jahren als Vermessungsingenieur und Projektleiter.
          </p>
          <Link href="/ueber-uns" className="mt-6 inline-block text-deep underline-offset-4 hover:underline">
            Über das Büro
          </Link>
        </div>
        <div className="relative min-h-[280px] bg-mist">
          <Image src="/photos/hochbau.jpg" alt="Totalstation auf einer Baustelle" fill className="object-cover" sizes="(min-width: 768px) 50vw, 100vw" />
        </div>
      </section>

      <section className="bg-mist">
        <div className="shell py-20">
          <h2 className="text-[30px] md:text-[40px]">Was Kunden schreiben</h2>
          <ul className="mt-10 grid gap-8 md:grid-cols-2">
            {reviews.map((review) => (
              <li key={review.name} className="border-t border-stone pt-4">
                <p className="text-[16px] text-ink">{review.text}</p>
                <p className="mt-3 text-[14px] text-slate">
                  {review.name}, {review.date}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="relative overflow-hidden bg-deep text-white">
        <div className="shell grid gap-8 py-20 md:grid-cols-2 md:items-center">
          <div>
            <h2 className="text-[32px] text-white md:text-[46px]">Was sollen wir für Sie messen?</h2>
            <Link
              href="/kontakt"
              className="mt-8 inline-flex h-12 items-center bg-white px-5 text-[16px] text-deep hover:bg-mist"
            >
              Vermessung anfragen
            </Link>
          </div>
          <div className="relative hidden h-56 md:block">
            <Image
              src="/brand/symbol.png"
              alt=""
              width={420}
              height={420}
              className="absolute -right-16 -bottom-24 h-[420px] w-[420px] object-cover"
            />
          </div>
        </div>
      </section>
    </>
  );
}
