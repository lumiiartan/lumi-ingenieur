import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ServiceMark } from "@/components/service-mark";
import { asset } from "@/lib/asset";
import { services } from "@/lib/services";

export const metadata: Metadata = {
  title: "Vermessungsleistungen in Langen, Frankfurt und Hessen",
  description:
    "Ingenieurvermessung, Absteckung, Lageplan, Bestandsvermessung, Laserscanning, Grenzanzeige und Wohnflächenberechnung. Büro in Langen.",
  alternates: { canonical: "/leistungen" },
};

export default function ServicesPage() {
  return (
    <div className="pt-24">
      <div className="frame pb-12 pt-10">
        <p className="kicker text-signal">Leistungen</p>
        <h1 className="display mt-4 max-w-5xl text-[52px] md:text-[96px]">Was LUMI misst und dokumentiert</h1>
        <p className="mt-6 max-w-2xl text-[18px] leading-7 text-slate">
          Acht Leistungen für Hochbau, Tiefbau und private Vorhaben. Jede Seite beschreibt Ablauf, Ergebnis und die Grenzen dessen, was das Büro ausführt.
        </p>
      </div>
      <ol>
        {services.map((service, index) => (
          <li key={service.slug} className="border-t border-white/10">
            <Link href={`/leistungen/${service.slug}`} className="group frame grid items-center gap-8 py-12 md:grid-cols-12">
              <span className="display text-[42px] text-white/55 md:col-span-2">{String(index + 1).padStart(2, "0")}</span>
              <div className="md:col-span-5">
                <ServiceMark slug={service.slug} className="mb-4 h-12 w-12 text-[#fa4616]" />
                <h2 className="display text-[32px] md:text-[44px]">{service.title}</h2>
                <p className="mt-3 text-[16px] leading-6 text-slate">{service.summary}</p>
              </div>
              <div className="relative aspect-[16/10] overflow-hidden md:col-span-5">
                <Image src={asset(service.image)} alt={service.imageAlt} fill className="object-cover transition-transform duration-700 group-hover:scale-[1.05]" sizes="(min-width: 768px) 40vw, 100vw" />
              </div>
            </Link>
          </li>
        ))}
      </ol>
    </div>
  );
}
