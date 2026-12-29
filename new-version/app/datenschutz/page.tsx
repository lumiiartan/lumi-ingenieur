import type { Metadata } from "next";
import { Kicker } from "@/components/brand";
import { Page } from "@/components/page";
import { site } from "@/lib/catalog";
import { whatsappEnabled } from "@/lib/contact";

export const metadata: Metadata = {
  title: "Datenschutz",
  description: "Datenschutzerklärung des Ingenieur- und Vermessungsbüros LUMI.",
  alternates: { canonical: "/datenschutz" },
};

export default function PrivacyPage() {
  return (
    <Page>
      <article className="page-hero">
        <div className="wrap">
          <Kicker>Rechtliches</Kicker>
          <h1>Datenschutz</h1>
          <div className="legal" style={{ marginTop: 48 }}>
            <p>
              Verantwortlich für die Datenverarbeitung auf dieser Website ist {site.name}, {site.owner}, {site.street}, {site.zip} {site.city}, {site.email}, {site.phone}.
            </p>
            <h2>Aufruf der Website</h2>
            <p>
              Beim Aufruf verarbeitet der Hosting-Anbieter technisch notwendige Daten, etwa IP-Adresse, Zeitpunkt und aufgerufene Seite. Das ist erforderlich, um die Seite
              auszuliefern und die Sicherheit zu gewährleisten. Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO.
            </p>
            <h2>Kontaktformular</h2>
            <p>
              Wenn Sie das Formular senden, verarbeiten wir Name, E-Mail-Adresse, optional die Telefonnummer und Ihre Nachricht, um die Anfrage zu beantworten.
              Rechtsgrundlage ist Art. 6 Abs. 1 lit. b DSGVO, soweit es um die Anbahnung eines Auftrags geht, sonst Art. 6 Abs. 1 lit. f DSGVO. Die Daten werden nicht
              verkauft.
            </p>
            <p>
              Das Formular bereitet Ihre Anfrage als E-Mail in Ihrem E-Mail-Programm vor. Übertragen wird sie erst, wenn Sie die E-Mail selbst absenden.
            </p>
            {whatsappEnabled ? (
              <>
                <h2>WhatsApp</h2>
                <p>
                  Wenn Sie uns über WhatsApp schreiben, werden Ihre Nachricht und Ihre Telefonnummer über den Dienst WhatsApp der WhatsApp Ireland Limited übertragen. Es
                  gelten zusätzlich deren Datenschutzbestimmungen. Die Website selbst lädt keine Inhalte von WhatsApp; der Link öffnet den Dienst erst, wenn Sie ihn
                  anklicken. Rechtsgrundlage ist Art. 6 Abs. 1 lit. b DSGVO, soweit es um die Anbahnung eines Auftrags geht. Wenn Sie WhatsApp nicht nutzen möchten,
                  erreichen Sie uns per Telefon oder E-Mail.
                </p>
              </>
            ) : null}
            <h2>Keine Analyse-Cookies</h2>
            <p>Diese Website setzt keine Analyse-Cookies und keine Werbe-Cookies. Deshalb gibt es kein Einwilligungsbanner für Tracking.</p>
            <h2>Ihre Rechte</h2>
            <p>
              Sie haben das Recht auf Auskunft, Berichtigung, Löschung, Einschränkung der Verarbeitung, Datenübertragbarkeit und Widerspruch. Außerdem können Sie sich bei
              einer Datenschutzaufsichtsbehörde beschweren. Für Hessen ist das der Hessische Beauftragte für Datenschutz und Informationsfreiheit.
            </p>
            <p className="small stand">Stand: Dezember 2026</p>
          </div>
        </div>
      </article>
    </Page>
  );
}
