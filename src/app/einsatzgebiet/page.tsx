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
    <div className="frame py-28 md:py-36">
      <p className="kicker text-signal">Einsatzgebiet</p>
      <h1 className="display mt-4 max-w-4xl text-[48px] md:text-[88px]">Von Langen aus im Rhein-Main-Gebiet.</h1>
      <p className="mt-6 max-w-2xl text-[18px] leading-7 text-slate">
        Das Büro sitzt in Langen. Der Schwerpunkt liegt im Rhein-Main-Gebiet. Darüber hinaus fährt LUMI Vorhaben im Umkreis von etwa 200 Kilometern um Frankfurt an, wenn Termin und Aufwand passen.
      </p>
      <ul className="mt-14 grid gap-8 md:grid-cols-2">
        {cities.map((city, index) => (
          <li key={city.slug} className="border-t border-white/10 pt-4">
            <Link href={`/einsatzgebiet/${city.slug}`} className="group block">
              <p className="text-[13px] text-signal">{String(index + 1).padStart(2, "0")}</p>
              <h2 className="display mt-2 text-[32px] group-hover:text-signal">{city.name}</h2>
              <p className="mt-2 text-[16px] leading-6 text-slate">{city.lead}</p>
            </Link>
          </li>
        ))}
      </ul>
      <p className="mt-12 max-w-2xl text-[16px] leading-7 text-slate">
        Weitere Orte im Umkreis, etwa Rüsselsheim, Dreieich, Neu-Isenburg oder Gemeinden im Odenwald und am Untermain, fragen Sie direkt an. Ein abgeschlossenes Projekt außerhalb des Kernraums ist die Umspannanlage in Ditzenbach.
      </p>
    </div>
  );
}
