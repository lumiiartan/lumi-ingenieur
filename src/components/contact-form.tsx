"use client";

import { FormEvent, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

export function ContactForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [message, setMessage] = useState("");

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    setStatus("sending");
    setMessage("");
    const name = String(data.get("name") || "");
    const email = String(data.get("email") || "");
    const phone = String(data.get("phone") || "");
    const text = String(data.get("message") || "");
    try {
      const response = await fetch(`${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/api/kontakt`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          phone,
          message: text,
          company: data.get("company"),
        }),
      });
      const payload = (await response.json()) as { ok?: boolean; error?: string; preview?: boolean };
      if (!response.ok || !payload.ok) {
        setStatus("error");
        setMessage(payload.error || "Die Nachricht konnte nicht gesendet werden.");
        return;
      }
      setStatus("sent");
      setMessage(
        payload.preview
          ? "Die Anfrage wurde angenommen. Der E-Mail-Versand ist noch nicht eingerichtet. Bitte rufen Sie uns an oder schreiben Sie an info@lumi-ingenieur.de."
          : "Danke. Wir melden uns innerhalb von 24 Stunden.",
      );
      form.reset();
    } catch {
      const body = encodeURIComponent(`Name: ${name}\nE-Mail: ${email}\nTelefon: ${phone}\n\n${text}`);
      window.location.href = `mailto:info@lumi-ingenieur.de?subject=${encodeURIComponent("Anfrage über die Website")}&body=${body}`;
      setStatus("sent");
      setMessage("Diese Demo öffnet Ihr E-Mail-Programm. Sie können uns auch direkt anrufen oder an info@lumi-ingenieur.de schreiben.");
    }
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-4 text-[#080b10]">
      <div className="hidden" aria-hidden="true">
        <Label htmlFor="company">Firma</Label>
        <Input id="company" name="company" tabIndex={-1} autoComplete="off" />
      </div>
      <div className="grid gap-2">
        <Label htmlFor="name">Name</Label>
        <Input id="name" name="name" required maxLength={120} className="h-11 rounded-none border-[#080b10]/25 bg-white text-[#080b10]" />
      </div>
      <div className="grid gap-2">
        <Label htmlFor="email">E-Mail</Label>
        <Input id="email" name="email" type="email" required maxLength={160} className="h-11 rounded-none border-[#080b10]/25 bg-white text-[#080b10]" />
      </div>
      <div className="grid gap-2">
        <Label htmlFor="phone">Telefon</Label>
        <Input id="phone" name="phone" type="tel" maxLength={40} className="h-11 rounded-none border-[#080b10]/25 bg-white text-[#080b10]" />
      </div>
      <div className="grid gap-2">
        <Label htmlFor="message">Nachricht</Label>
        <Textarea id="message" name="message" required maxLength={4000} rows={6} className="rounded-none border-[#080b10]/25 bg-white text-[#080b10]" />
      </div>
      <Button type="submit" disabled={status === "sending"} className="h-12 rounded-none bg-[#080b10] px-5 text-[15px] text-[#f4f0e6] hover:bg-[#01285f]">
        {status === "sending" ? "Wird gesendet" : "Nachricht senden"}
      </Button>
      {message ? (
        <p className={status === "error" ? "text-[15px] text-signal" : "text-[15px] text-[#01285f]"} role="status">
          {message}
        </p>
      ) : null}
    </form>
  );
}
