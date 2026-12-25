"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { asset } from "@/lib/asset";
import { nav, site } from "@/lib/site";

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("keydown", onKey);
    };
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 border-b transition-colors duration-300 ${
        scrolled ? "border-stone bg-white shadow-[0_1px_0_rgba(1,40,95,0.04)]" : "border-transparent bg-white"
      }`}
    >
      <div className="shell flex items-center justify-between gap-6 py-4">
        <Link href="/" className="shrink-0" aria-label={`${site.name}, Startseite`}>
          <Image
            src={asset("/brand/logo-secondary.png")}
            alt="lumi"
            width={148}
            height={36}
            priority
            className="h-8 w-auto md:h-9"
          />
        </Link>
        <nav className="hidden items-center gap-7 text-[15px] text-deep lg:flex" aria-label="Hauptnavigation">
          {nav.map((item) => (
            <Link key={item.href} href={item.href} className="transition-colors hover:text-mid">
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <Link
            href="/kontakt"
            className="hidden h-10 items-center bg-deep px-4 text-[15px] text-white transition-colors hover:bg-mid sm:inline-flex"
          >
            Anfrage senden
          </Link>
          <button
            type="button"
            className="inline-flex h-10 items-center border border-stone px-3 text-[15px] text-deep lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((value) => !value)}
          >
            {open ? "Schließen" : "Menü"}
          </button>
        </div>
      </div>
      {open ? (
        <nav id="mobile-nav" className="border-t border-stone bg-white lg:hidden" aria-label="Seitennavigation">
          <div className="shell flex flex-col py-3">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="border-b border-mist py-3 text-[17px] text-deep"
                onClick={() => setOpen(false)}
              >
                {item.label}
              </Link>
            ))}
            <Link href="/kontakt" className="py-3 text-[17px] text-deep" onClick={() => setOpen(false)}>
              Anfrage senden
            </Link>
          </div>
        </nav>
      ) : null}
    </header>
  );
}
