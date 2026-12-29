"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Icon, WhatsAppGlyph } from "@/components/brand";
import { site } from "@/lib/catalog";
import { quoteHref, whatsappEnabled, whatsappHref } from "@/lib/contact";

/** Phones only: call, WhatsApp and quote request stay one tap away once the hero is passed. */
export function ActionBar() {
  const pathname = usePathname();
  const [visible, setVisible] = useState(false);
  const onContact = pathname.startsWith("/kontakt");

  useEffect(() => {
    const onScroll = () => {
      const nearEnd = window.innerHeight + window.scrollY > document.body.scrollHeight - 520;
      setVisible(window.scrollY > 420 && !nearEnd);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [pathname]);

  if (onContact) return null;

  return (
    <div className={`action-bar ${visible ? "is-visible" : ""}`} aria-label="Schnellkontakt" role="region">
      <a href={site.phoneHref}>
        <Icon name="telefon" />
        Anrufen
      </a>
      {whatsappEnabled ? (
        <a href={whatsappHref()} target="_blank" rel="noopener noreferrer">
          <WhatsAppGlyph />
          WhatsApp
        </a>
      ) : null}
      <Link href={quoteHref()} className="action-bar-primary">
        Angebot anfragen
      </Link>
    </div>
  );
}
