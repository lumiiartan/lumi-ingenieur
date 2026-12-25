import type { Metadata } from "next";
import { ContactForm } from "@/components/contact-form";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Kontakt | Vermessungsbüro Langen",
  description:
    "Kontakt zum Ingenieur- und Vermessungsbüro LUMI in Langen. Telefon, E-Mail und Anfrageformular. Antwort innerhalb von 24 Stunden.",
  alternates: { canonical: "/kontakt" },
};

export default function ContactPage() {
  return (
    <div className="pt-16">
      <div className="frame grid gap-12 py-16 md:grid-cols-12 md:py-24">
        <div className="md:col-span-5">
          <p className="kicker text-signal">Kontakt</p>
          <h1 className="display mt-4 text-[52px] md:text-[80px]">Anfrage senden</h1>
          <p className="mt-6 text-[18px] leading-7 text-slate">
            Schreiben Sie uns das Vorhaben und die Adresse. Wir melden uns innerhalb von 24 Stunden.
          </p>
          <dl className="mt-10 space-y-5 text-[17px]">
            <div>
              <dt className="kicker text-slate">Telefon</dt>
              <dd className="mt-1">
                <a href={site.phoneHref} className="underline-offset-4 hover:underline">{site.phone}</a>
              </dd>
            </div>
            <div>
              <dt className="kicker text-slate">E-Mail</dt>
              <dd className="mt-1">
                <a href={`mailto:${site.email}`} className="underline-offset-4 hover:underline">{site.email}</a>
              </dd>
            </div>
            <div>
              <dt className="kicker text-slate">Adresse</dt>
              <dd className="mt-1">
                {site.owner}
                <br />
                {site.street}
                <br />
                {site.zip} {site.city}
              </dd>
            </div>
            <div>
              <dt className="kicker text-slate">Öffnungszeiten</dt>
              <dd className="mt-1">
                {site.hours.map((row) => (
                  <p key={row.days}>{row.days}: {row.time}</p>
                ))}
              </dd>
            </div>
          </dl>
        </div>
        <div className="paper p-6 md:col-span-6 md:col-start-7 md:p-10">
          <h2 className="display text-[32px]">Nachricht</h2>
          <div className="mt-6">
            <ContactForm />
          </div>
        </div>
      </div>
    </div>
  );
}
