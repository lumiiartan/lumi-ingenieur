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
    <div className="shell grid gap-12 py-16 md:grid-cols-12">
      <div className="md:col-span-5">
        <h1 className="text-[40px] leading-[1.08] md:text-[56px]">Kontakt</h1>
        <p className="mt-6 text-[18px]">
          Schreiben Sie uns das Vorhaben und die Adresse. Wir melden uns innerhalb von 24 Stunden.
        </p>
        <dl className="mt-8 space-y-4 text-[17px]">
          <div>
            <dt className="text-[14px] text-slate">Telefon</dt>
            <dd>
              <a href={site.phoneHref}>{site.phone}</a>
            </dd>
          </div>
          <div>
            <dt className="text-[14px] text-slate">E-Mail</dt>
            <dd>
              <a href={`mailto:${site.email}`}>{site.email}</a>
            </dd>
          </div>
          <div>
            <dt className="text-[14px] text-slate">Adresse</dt>
            <dd>
              {site.owner}
              <br />
              {site.street}
              <br />
              {site.zip} {site.city}
            </dd>
          </div>
          <div>
            <dt className="text-[14px] text-slate">Öffnungszeiten</dt>
            <dd>
              {site.hours.map((row) => (
                <p key={row.days}>
                  {row.days}: {row.time}
                </p>
              ))}
            </dd>
          </div>
        </dl>
      </div>
      <div className="md:col-span-6 md:col-start-7">
        <h2 className="text-[28px]">Nachricht senden</h2>
        <div className="mt-6">
          <ContactForm />
        </div>
      </div>
    </div>
  );
}
