"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { asset } from "@/lib/asset";
import { nav, site } from "@/lib/site";

export function SiteHeader() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menuPath, setMenuPath] = useState<string | null>(null);
  const open = menuPath === pathname;
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const frame = requestAnimationFrame(() => setMounted(true));
    return () => cancelAnimationFrame(frame);
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuPath(null);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("keydown", onKey);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className={`fixed inset-x-0 top-0 z-40 transition-colors duration-300 ${scrolled || open ? "bg-[#01285f]/94 backdrop-blur-md" : "bg-transparent"}`}>
      <div className="frame flex items-center justify-between gap-6 py-3">
        <Link href="/" aria-label={`${site.name}, Startseite`}>
          <Image src={asset("/brand/logo-primary-white.png")} alt="lumi, Ingenieur- und Vermessungsbüro" width={2553} height={923} priority className="h-14 w-auto md:h-16" />
        </Link>
        <nav className="hidden items-center gap-7 text-[14px] tracking-[0.04em] text-[#ffffff] lg:flex" aria-label="Hauptnavigation">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`transition-colors hover:text-signal ${pathname === item.href || pathname.startsWith(`${item.href}/`) ? "text-signal" : ""}`}
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <Link href="/kontakt" className="hidden h-10 items-center bg-signal px-4 text-[14px] text-[#01142f] sm:inline-flex">
            Anfrage
          </Link>
          <button
            type="button"
            className="inline-flex h-10 items-center border border-white/25 px-3 text-[14px] lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setMenuPath(open ? null : pathname)}
          >
            {open ? "Schließen" : "Menü"}
          </button>
        </div>
      </div>
      {mounted && open
        ? createPortal(
            <nav id="mobile-nav" className="fixed inset-x-0 top-20 bottom-0 z-30 overflow-y-auto bg-[#01285f] lg:hidden" aria-label="Seitennavigation">
              <div className="frame flex flex-col py-4">
                {nav.map((item, index) => (
                  <Link key={item.href} href={item.href} className="display border-b border-white/10 py-4 text-[36px]" onClick={() => setMenuPath(null)}>
                    <span className="mr-3 text-[16px] text-signal">{String(index + 1).padStart(2, "0")}</span>
                    {item.label}
                  </Link>
                ))}
                <a href={site.phoneHref} className="mt-8 text-[18px]">{site.phone}</a>
              </div>
            </nav>,
            document.body,
          )
        : null}
    </header>
  );
}
