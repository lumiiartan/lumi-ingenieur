import Image from "next/image";
import Link from "next/link";
import { nav, site } from "@/lib/site";

export function SiteHeader() {
  return (
    <header className="border-b border-stone bg-white">
      <div className="shell flex items-center justify-between gap-6 py-4">
        <Link href="/" className="shrink-0" aria-label={`${site.name}, Startseite`}>
          <Image
            src="/brand/logo-secondary.png"
            alt="lumi"
            width={148}
            height={36}
            priority
            className="h-9 w-auto"
          />
        </Link>
        <nav className="hidden items-center gap-6 text-[15px] text-deep md:flex" aria-label="Hauptnavigation">
          {nav.map((item) => (
            <Link key={item.href} href={item.href} className="hover:text-mid">
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <a href={site.phoneHref} className="hidden text-[15px] text-deep lg:inline">
            {site.phone}
          </a>
          <Link
            href="/kontakt"
            className="inline-flex h-10 items-center bg-deep px-4 text-[15px] text-white hover:bg-mid"
          >
            Anfrage senden
          </Link>
        </div>
      </div>
      <nav className="shell flex flex-wrap gap-x-4 gap-y-2 pb-3 text-[14px] text-deep md:hidden" aria-label="Seitennavigation">
        {nav.map((item) => (
          <Link key={item.href} href={item.href} className="whitespace-nowrap">
            {item.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
