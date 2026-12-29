"use client";

import { type FormEvent, useEffect, useRef, useState } from "react";
import { Arrow, WhatsAppGlyph, pad } from "@/components/brand";
import { site } from "@/lib/content/site";
import { mailHref, whatsappEnabled, whatsappHref } from "@/lib/contact";

type Option = { slug: string; title: string };

const roles = ["Privat", "Architektur oder Planung", "Bauunternehmen", "Projektentwicklung oder Verwaltung", "Kommune oder Versorger", "Sonstiges"];
const timings = ["So bald wie möglich", "In den nächsten zwei Wochen", "In ein bis drei Monaten", "Noch offen"];
const documents = ["Flurkarte", "Bauplan", "Lageplan", "Grundriss", "Noch keine"];

// A static site has no server to send mail. Set NEXT_PUBLIC_FORM_ENDPOINT (for example a form service
// that accepts JSON) to submit directly; without it the form prepares an e-mail in the visitor's mail program.
const endpoint = process.env.NEXT_PUBLIC_FORM_ENDPOINT ?? "";

function summary(data: FormData, services: Option[]) {
  const service = services.find((item) => item.slug === data.get("service"))?.title ?? "Noch unklar, bitte beraten";
  const docs = data.getAll("documents").map(String);
  const lines = [
    `Leistung: ${service}`,
    `Ich bin: ${data.get("role") || "—"}`,
    `Objekt / Ort: ${data.get("location") || "—"}`,
    `Zeitraum: ${data.get("timing") || "—"}`,
    `Unterlagen: ${docs.length ? docs.join(", ") : "—"}`,
    "",
    String(data.get("message") || ""),
    "",
    `Name: ${data.get("name")}`,
    `E-Mail: ${data.get("email")}`,
    `Telefon: ${data.get("phone") || "—"}`,
    data.get("callback") ? "Bitte um Rückruf." : "",
  ];
  return { service, text: lines.filter((line, index, all) => !(line === "" && all[index - 1] === "")).join("\n").trim() };
}

export function QuoteForm({ services }: { services: Option[] }) {
  const serviceRef = useRef<HTMLSelectElement>(null);
  const [status, setStatus] = useState<"idle" | "sending" | "mail" | "sent" | "error">("idle");
  const [prepared, setPrepared] = useState("");
  const statusRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const slug = new URLSearchParams(window.location.search).get("leistung") ?? "";
    // Preselect the service named in ?leistung= (links from service pages). Static pages cannot read it at build time.
    if (serviceRef.current && services.some((service) => service.slug === slug)) serviceRef.current.value = slug;
  }, [services]);

  useEffect(() => {
    if (status !== "idle" && status !== "sending") statusRef.current?.focus();
  }, [status]);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    if (data.get("website")) return; // honeypot
    const { service, text } = summary(data, services);
    const subject = `Anfrage: ${service}${data.get("location") ? `, ${data.get("location")}` : ""}`;
    setPrepared(text);

    if (endpoint) {
      setStatus("sending");
      try {
        const response = await fetch(endpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({ subject, message: text, email: data.get("email"), name: data.get("name") }),
        });
        if (!response.ok) throw new Error(String(response.status));
        setStatus("sent");
        form.reset();
      } catch {
        setStatus("error");
      }
      return;
    }

    window.location.href = mailHref(subject, text);
    setStatus("mail");
  }

  return (
    <form className="quote-form" id="anfrage" onSubmit={onSubmit} noValidate={false}>
      <p className="form-step">
        <span className="num">{pad(1)}</span>Ihr Vorhaben
      </p>
      <div className="form-row two">
        <div className="field">
          <label htmlFor="service">Leistung</label>
          <select id="service" name="service" ref={serviceRef} defaultValue="">
            <option value="">Noch unklar, bitte beraten</option>
            {services.map((service) => (
              <option key={service.slug} value={service.slug}>
                {service.title}
              </option>
            ))}
          </select>
        </div>
        <div className="field">
          <label htmlFor="location">
            Objektadresse oder Ort <span className="hint">(Pflicht)</span>
          </label>
          <input id="location" name="location" required maxLength={160} autoComplete="street-address" placeholder="z. B. Musterstraße 1, Langen" />
        </div>
      </div>
      <fieldset className="field">
        <legend>Ich bin</legend>
        <div className="choice-grid" style={{ marginTop: 8 }}>
          {roles.map((role) => (
            <label key={role} className="choice">
              <input type="radio" name="role" value={role} />
              <span>{role}</span>
            </label>
          ))}
        </div>
      </fieldset>
      <div className="form-row two">
        <div className="field">
          <label htmlFor="timing">Gewünschter Zeitraum</label>
          <select id="timing" name="timing" defaultValue="">
            <option value="">Bitte wählen</option>
            {timings.map((timing) => (
              <option key={timing}>{timing}</option>
            ))}
          </select>
        </div>
        <fieldset className="field">
          <legend>Vorhandene Unterlagen</legend>
          <div className="choice-grid" style={{ marginTop: 8 }}>
            {documents.map((item) => (
              <label key={item} className="choice">
                <input type="checkbox" name="documents" value={item} />
                <span>{item}</span>
              </label>
            ))}
          </div>
        </fieldset>
      </div>
      <div className="field">
        <label htmlFor="message">
          Beschreibung <span className="hint">(Pflicht)</span>
        </label>
        <textarea id="message" name="message" required minLength={10} maxLength={4000} rows={5} placeholder="Was soll gemessen werden, und wofür brauchen Sie das Ergebnis?" />
      </div>

      <p className="form-step">
        <span className="num">{pad(2)}</span>Ihre Kontaktdaten
      </p>
      <div className="form-row two">
        <div className="field">
          <label htmlFor="name">
            Name <span className="hint">(Pflicht)</span>
          </label>
          <input id="name" name="name" required maxLength={120} autoComplete="name" />
        </div>
        <div className="field">
          <label htmlFor="email">
            E-Mail <span className="hint">(Pflicht)</span>
          </label>
          <input id="email" name="email" type="email" required maxLength={160} autoComplete="email" />
        </div>
      </div>
      <div className="form-row two">
        <div className="field">
          <label htmlFor="phone">Telefon</label>
          <input id="phone" name="phone" type="tel" maxLength={40} autoComplete="tel" />
        </div>
        <label className="check-row" style={{ alignSelf: "end", paddingBottom: 14 }}>
          <input type="checkbox" name="callback" value="ja" />
          Bitte rufen Sie mich zurück.
        </label>
      </div>
      <div className="honeypot" aria-hidden="true">
        <label htmlFor="website">Website</label>
        <input id="website" name="website" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="form-submit">
        <button type="submit" className="btn btn-solid" disabled={status === "sending"}>
          <span className="btn-label">{status === "sending" ? "Wird gesendet" : "Anfrage senden"}</span>
          <Arrow />
        </button>
        <p className="small" style={{ maxWidth: "44ch" }}>
          {endpoint
            ? "Wir melden uns innerhalb von 24 Stunden."
            : "Ihr E-Mail-Programm öffnet sich mit der vorbereiteten Anfrage. Wir melden uns innerhalb von 24 Stunden."}{" "}
          Hinweise zum <a href={`${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/datenschutz/`} style={{ color: "var(--blue)", borderBottom: "1px solid var(--stone)" }}>Datenschutz</a>.
        </p>
      </div>

      {status === "mail" || status === "sent" || status === "error" ? (
        <div ref={statusRef} tabIndex={-1} className={`form-status ${status === "error" ? "is-error" : ""}`} role="status">
          <h3>
            {status === "sent" ? "Danke. Ihre Anfrage ist angekommen." : status === "mail" ? "Ihre Anfrage ist vorbereitet." : "Die Anfrage konnte nicht gesendet werden."}
          </h3>
          <p>
            {status === "sent"
              ? "Wir melden uns innerhalb von 24 Stunden."
              : status === "mail"
                ? "Bitte senden Sie die E-Mail in Ihrem E-Mail-Programm ab. Öffnet sich keines, nutzen Sie einen der anderen Wege."
                : "Bitte versuchen Sie es noch einmal oder nutzen Sie einen der anderen Wege."}
          </p>
          {status !== "sent" ? (
            <div className="sibling-links">
              {whatsappEnabled && prepared ? (
                <a className="chip" href={whatsappHref(prepared)} target="_blank" rel="noopener noreferrer">
                  <WhatsAppGlyph /> &nbsp;Per WhatsApp senden
                </a>
              ) : null}
              <a className="chip" href={mailHref("Anfrage über die Website", prepared)}>
                E-Mail erneut öffnen
              </a>
              <a className="chip" href={site.phoneHref}>
                Anrufen
              </a>
            </div>
          ) : null}
        </div>
      ) : null}
    </form>
  );
}
