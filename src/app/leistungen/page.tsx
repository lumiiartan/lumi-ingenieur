import type { Metadata } from "next";
import { ServiceRows } from "@/components/service-rows";
import { services } from "@/lib/services";

export const metadata: Metadata = {
  title: "Vermessungsleistungen in Langen, Frankfurt und Hessen",
  description:
    "Ingenieurvermessung, Absteckung, Lageplan, Bestandsvermessung, Laserscanning, Grenzanzeige und Wohnflächenberechnung. Büro in Langen.",
  alternates: { canonical: "/leistungen" },
};

export default function ServicesPage() {
  return (
    <div className="shell py-16 md:py-20">
      <p className="text-[14px] text-slate">Leistungen</p>
      <h1 className="mt-3 max-w-3xl text-[42px] leading-[1.02] md:text-[68px]">Was LUMI misst und dokumentiert</h1>
      <p className="mt-6 max-w-2xl text-[18px] leading-7">
        Acht Leistungen für Hochbau, Tiefbau und private Vorhaben. Jede Seite beschreibt Ablauf, Ergebnis und die Grenzen dessen, was das Büro ausführt.
      </p>
      <div className="mt-12">
        <ServiceRows services={services} />
      </div>
    </div>
  );
}
