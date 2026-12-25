import type { Metadata } from "next";
import Link from "next/link";
import { cities } from "@/lib/cities";

export const metadata: Metadata = {
  title: "Einsatzgebiet | Vermessung im Umkreis von Frankfurt",
  description:
    "LUMI misst von Langen aus in Frankfurt, Darmstadt, Offenbach, Wiesbaden, Mainz, Hanau und im Umkreis von 200 Kilometern um Frankfurt.",
  alternates: { canonical: "/einsatzgebiet" },
};

export default function AreaPage() {
  return (
    <div className="shell py-16 md:py-20">
      <p className="text-[14px] text-slate">Einsatzgebiet</p>
      <h1 className="mt-3 max-w-3xl text-[42px] leading-[1.02] md:text-[64px]">Einsatzgebiet</h1>
      <p className="mt-6 max-w-2xl text-[18px]">
        Das Büro sitzt in Langen. Der Schwerpunkt liegt im Rhein-Main-Gebiet. Darüber hinaus fährt LUMI Vorhaben im Umkreis von etwa 200 Kilometern um Frankfurt an, wenn Termin und Aufwand passen.
      </p>
      <ul className="mt-12 grid gap-6 md:grid-cols-2">
        {cities.map((city) => (
          <li key={city.slug} className="border-t border-stone pt-4">
            <Link href={`/einsatzgebiet/${city.slug}`}>
              <h2 className="text-[24px]">{city.name}</h2>
              <p className="mt-2 text-[16px] text-slate">{city.lead}</p>
            </Link>
          </li>
        ))}
      </ul>
      <p className="mt-12 max-w-2xl text-[16px] text-slate">
        Weitere Orte im Umkreis, etwa Rüsselsheim, Dreieich, Neu-Isenburg oder Gemeinden im Odenwald und am Untermain, fragen Sie direkt an. Ein abgeschlossenes Projekt außerhalb des Kernraums ist die Umspannanlage in Ditzenbach.
      </p>
    </div>
  );
}
