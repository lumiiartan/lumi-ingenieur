import type { Metadata } from "next";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Datenschutz",
  description: "Datenschutzerklärung des Ingenieur- und Vermessungsbüros LUMI.",
  alternates: { canonical: "/datenschutz" },
};

export default function PrivacyPage() {
  return (
    <article className="shell max-w-3xl py-28 md:py-36">
      <h1 className="display text-[48px] md:text-[72px]">Datenschutz</h1>
      <p className="mt-6 text-slate">
        Verantwortlich für die Datenverarbeitung auf dieser Website ist {site.name}, {site.owner}, {site.street}, {site.zip} {site.city}, {site.email}, {site.phone}.
      </p>
      <h2 className="mt-10 text-[24px]">Aufruf der Website</h2>
      <p className="mt-4 text-slate">
        Beim Aufruf verarbeitet der Hosting-Anbieter technisch notwendige Daten, etwa IP-Adresse, Zeitpunkt und aufgerufene Seite. Das ist erforderlich, um die Seite auszuliefern und die Sicherheit zu gewährleisten. Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO.
      </p>
      <h2 className="mt-10 text-[24px]">Kontaktformular</h2>
      <p className="mt-4 text-slate">
        Wenn Sie das Formular senden, verarbeiten wir Name, E-Mail-Adresse, optional die Telefonnummer und Ihre Nachricht, um die Anfrage zu beantworten. Rechtsgrundlage ist Art. 6 Abs. 1 lit. b DSGVO, soweit es um die Anbahnung eines Auftrags geht, sonst Art. 6 Abs. 1 lit. f DSGVO. Die Daten werden nicht verkauft.
      </p>
      <h2 className="mt-10 text-[24px]">Keine Analyse-Cookies</h2>
      <p className="mt-4 text-slate">
        Diese Website setzt keine Analyse-Cookies und keine Werbe-Cookies. Deshalb gibt es kein Einwilligungsbanner für Tracking.
      </p>
      <h2 className="mt-10 text-[24px]">Ihre Rechte</h2>
      <p className="mt-4 text-slate">
        Sie haben das Recht auf Auskunft, Berichtigung, Löschung, Einschränkung der Verarbeitung, Datenübertragbarkeit und Widerspruch. Außerdem können Sie sich bei einer Datenschutzaufsichtsbehörde beschweren. Für Hessen ist das der Hessische Beauftragte für Datenschutz und Informationsfreiheit.
      </p>
      <p className="mt-8 text-[14px] text-slate">Stand: Dezember 2026</p>
    </article>
  );
}
