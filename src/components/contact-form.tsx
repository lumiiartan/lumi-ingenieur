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
    try {
      const response = await fetch("/api/kontakt", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: data.get("name"),
          email: data.get("email"),
          phone: data.get("phone"),
          message: data.get("message"),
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
      setStatus("error");
      setMessage("Die Nachricht konnte nicht gesendet werden. Bitte rufen Sie uns an.");
    }
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-4">
      <div className="hidden">
        <Label htmlFor="company">Firma</Label>
        <Input id="company" name="company" tabIndex={-1} autoComplete="off" />
      </div>
      <div className="grid gap-2">
        <Label htmlFor="name">Name</Label>
        <Input id="name" name="name" required maxLength={120} className="h-11 rounded-none" />
      </div>
      <div className="grid gap-2">
        <Label htmlFor="email">E-Mail</Label>
        <Input id="email" name="email" type="email" required maxLength={160} className="h-11 rounded-none" />
      </div>
      <div className="grid gap-2">
        <Label htmlFor="phone">Telefon</Label>
        <Input id="phone" name="phone" type="tel" maxLength={40} className="h-11 rounded-none" />
      </div>
      <div className="grid gap-2">
        <Label htmlFor="message">Nachricht</Label>
        <Textarea id="message" name="message" required maxLength={4000} rows={6} className="rounded-none" />
      </div>
      <Button type="submit" disabled={status === "sending"} className="h-11 rounded-none px-5 text-[15px]">
        {status === "sending" ? "Wird gesendet" : "Nachricht senden"}
      </Button>
      {message ? (
        <p className={status === "error" ? "text-[15px] text-signal" : "text-[15px] text-deep"} role="status">
          {message}
        </p>
      ) : null}
    </form>
  );
}
