import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { services } from "@/lib/services";

export const metadata: Metadata = {
  title: "Vermessungsleistungen in Langen, Frankfurt und Hessen",
  description:
    "Ingenieurvermessung, Absteckung, Lageplan, Bestandsvermessung, Laserscanning, Grenzanzeige und Wohnflächenberechnung. Büro in Langen.",
  alternates: { canonical: "/leistungen" },
};

export default function ServicesPage() {
  return (
    <div className="shell py-16">
      <h1 className="max-w-3xl text-[40px] leading-[1.08] md:text-[56px]">Leistungen</h1>
      <p className="mt-6 max-w-2xl text-[18px]">
        LUMI misst für Hochbau, Tiefbau und private Vorhaben. Jede Leistung hat eine eigene Seite mit Ablauf und den Grenzen dessen, was das Büro ausführt.
      </p>
      <ul className="mt-12 grid gap-10">
        {services.map((service) => (
          <li key={service.slug} className="grid gap-6 border-t border-stone pt-8 md:grid-cols-12">
            <div className="relative aspect-[4/3] bg-mist md:col-span-4">
              <Image src={service.image} alt={service.imageAlt} fill className="object-cover" sizes="(min-width: 768px) 33vw, 100vw" />
            </div>
            <div className="md:col-span-7 md:col-start-6">
              <h2 className="text-[28px]">{service.title}</h2>
              <p className="mt-3 text-[17px] text-slate">{service.summary}</p>
              <Link href={`/leistungen/${service.slug}`} className="mt-4 inline-block text-deep underline-offset-4 hover:underline">
                Zur Leistung
              </Link>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
