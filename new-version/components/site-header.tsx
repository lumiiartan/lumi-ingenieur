"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Arrow, Icon, LumiSymbol, WhatsAppGlyph, pad } from "@/components/brand";
import { groups, services, site } from "@/lib/catalog";
import { quoteHref, whatsappEnabled, whatsappHref } from "@/lib/contact";
import { mainNav } from "@/lib/nav";

const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";


function isActive(pathname: string, href: string) {
  const clean = href.replace(/\/$/, "");
  return pathname === clean || pathname === href || pathname.startsWith(`${clean}/`);
}

export function SiteHeader() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [panelOpen, setPanelOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const closeTimer = useRef<number | undefined>(undefined);
  const lastY = useRef(0);

  // Close menus on navigation.
  const [lastPath, setLastPath] = useState(pathname);
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setMenuOpen(false);
    setPanelOpen(false);
  }

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 8);
      const down = y > lastY.current;
      setHidden(down && y > 320);
      lastY.current = y;
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        setPanelOpen(false);
      }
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
    document.documentElement.classList.toggle("menu-open", menuOpen);
    return () => document.documentElement.classList.remove("menu-open");
  }, [menuOpen]);

  const openPanel = () => {
    window.clearTimeout(closeTimer.current);
    setPanelOpen(true);
  };
  const closePanelSoon = () => {
    window.clearTimeout(closeTimer.current);
    closeTimer.current = window.setTimeout(() => setPanelOpen(false), 160);
  };

  const state = [
    "site-header",
    scrolled ? "is-scrolled" : "",
    hidden && !menuOpen && !panelOpen ? "is-hidden" : "",
    menuOpen ? "is-menu" : "",
  ].join(" ");

  return (
    <header className={state}>
      <div className="wrap header-bar">
        <Link href="/" className="header-logo" aria-label={`${site.name}, Startseite`}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={`${base}/brand/logo-secondary.svg`} alt="lumi" width={1201} height={293} className="logo-on-light" />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={`${base}/brand/logo-secondary-dark.svg`} alt="" width={1201} height={293} className="logo-on-dark" aria-hidden="true" />
        </Link>

        <nav className="header-nav" aria-label="Hauptnavigation">
          <ul>
            {mainNav.map((item) =>
              item.label === "Leistungen" ? (
                <li key={item.href} className="has-panel" onMouseEnter={openPanel} onMouseLeave={closePanelSoon}>
                  <Link href={item.href} className={isActive(pathname, item.href) ? "is-active" : ""} aria-current={isActive(pathname, item.href) ? "page" : undefined}>
                    {item.label}
                  </Link>
                  <button
                    type="button"
                    className="panel-toggle"
                    aria-expanded={panelOpen}
                    aria-controls="services-panel"
                    aria-label="Leistungen aufklappen"
                    onClick={() => setPanelOpen((open) => !open)}
                  >
                    <svg viewBox="0 0 12 12" aria-hidden="true">
                      <path d="M2 4.5l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.4" />
                    </svg>
                  </button>
                  <div id="services-panel" className={`services-panel ${panelOpen ? "is-open" : ""}`} onMouseEnter={openPanel} onMouseLeave={closePanelSoon}>
                    <div className="wrap services-panel-inner">
                      {groups.map((group) => (
                        <div key={group.key} className="panel-group">
                          <p className="small">{group.title}</p>
                          <ul>
                            {services
                              .filter((service) => service.group === group.key)
                              .map((service) => (
                                <li key={service.slug}>
                                  <Link href={`/leistungen/${service.slug}/`} onClick={() => setPanelOpen(false)}>
                                    <Icon name={service.icon} />
                                    <span>{service.title}</span>
                                  </Link>
                                </li>
                              ))}
                          </ul>
                        </div>
                      ))}
                      <div className="panel-cta">
                        <p>Nicht sicher, welche Leistung passt?</p>
                        <p className="small">Beschreiben Sie das Vorhaben. Wir sagen Ihnen, was gebraucht wird.</p>
                        <Link href={quoteHref()} className="text-link" onClick={() => setPanelOpen(false)}>
                          Vorhaben beschreiben <Arrow />
                        </Link>
                      </div>
                    </div>
                  </div>
                </li>
              ) : (
                <li key={item.href}>
                  <Link href={item.href} className={isActive(pathname, item.href) ? "is-active" : ""} aria-current={isActive(pathname, item.href) ? "page" : undefined}>
                    {item.label}
                  </Link>
                </li>
              ),
            )}
          </ul>
        </nav>

        <div className="header-actions">
          <a href={site.phoneHref} className="header-phone num" aria-label={`Anrufen: ${site.phone}`}>
            <Icon name="telefon" />
            <span>{site.phone}</span>
          </a>
          <Link href={quoteHref()} className="btn btn-solid btn-small header-cta">
            <span className="btn-label">Angebot anfragen</span>
          </Link>
          <button
            type="button"
            className="menu-toggle"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span className="menu-toggle-lines" aria-hidden="true">
              <span />
              <span />
            </span>
            <span className="sr-only">{menuOpen ? "Menü schließen" : "Menü öffnen"}</span>
          </button>
        </div>
      </div>

      <div id="mobile-menu" className={`mobile-menu ${menuOpen ? "is-open" : ""}`} aria-hidden={!menuOpen} inert={!menuOpen}>
        <div className="wrap mobile-menu-inner">
          <nav aria-label="Seitennavigation">
            <ol>
              {[{ href: "/", label: "Start" }, ...mainNav].map((item, index) => (
                <li key={item.href} style={{ ["--i" as string]: index }}>
                  <Link href={item.href} onClick={() => setMenuOpen(false)}>
                    <span className="num">{pad(index)}</span>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ol>
          </nav>
          <div className="mobile-menu-contact">
            <a href={site.phoneHref} className="num">
              <Icon name="telefon" /> {site.phone}
            </a>
            {whatsappEnabled ? (
              <a href={whatsappHref()} target="_blank" rel="noopener noreferrer">
                <WhatsAppGlyph /> WhatsApp
              </a>
            ) : null}
            <a href={`mailto:${site.email}`}>
              <Icon name="e-mail" /> {site.email}
            </a>
          </div>
          <LumiSymbol className="mobile-menu-symbol" ring="#ffffff" />
        </div>
      </div>
    </header>
  );
}
