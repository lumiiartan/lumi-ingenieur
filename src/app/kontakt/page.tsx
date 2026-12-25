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
    <div className="shell grid gap-12 py-16 md:grid-cols-12 md:py-20">
      <div className="md:col-span-5">
        <p className="text-[14px] text-slate">Kontakt</p>
        <h1 className="mt-3 text-[42px] leading-[1.02] md:text-[60px]">Anfrage senden</h1>
        <p className="mt-6 text-[18px] leading-7">
          Schreiben Sie uns das Vorhaben und die Adresse. Wir melden uns innerhalb von 24 Stunden.
        </p>
        <dl className="mt-10 space-y-5 text-[17px]">
          <div>
            <dt className="text-[14px] text-slate">Telefon</dt>
            <dd>
              <a href={site.phoneHref} className="underline-offset-4 hover:underline">
                {site.phone}
              </a>
            </dd>
          </div>
          <div>
            <dt className="text-[14px] text-slate">E-Mail</dt>
            <dd>
              <a href={`mailto:${site.email}`} className="underline-offset-4 hover:underline">
                {site.email}
              </a>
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
      <div className="border-t border-stone pt-8 md:col-span-6 md:col-start-7 md:border-t-0 md:pt-0">
        <h2 className="text-[28px]">Nachricht</h2>
        <div className="mt-6">
          <ContactForm />
        </div>
      </div>
    </div>
  );
}
