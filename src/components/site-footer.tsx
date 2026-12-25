import Image from "next/image";
import Link from "next/link";
import { asset } from "@/lib/asset";
import { nav, site } from "@/lib/site";
import { services } from "@/lib/services";

export function SiteFooter() {
  return (
    <footer className="border-t border-white/10 bg-[#080b10]">
      <div className="frame grid gap-12 py-16 md:grid-cols-12">
        <div className="md:col-span-4">
          <Image src={asset("/brand/logo-primary-white.png")} alt={site.name} width={220} height={80} className="h-16 w-auto" />
          <p className="mt-6 max-w-xs text-[15px] text-slate">{site.claim}</p>
          <p className="mt-4 max-w-xs text-[14px] text-slate">{site.titleDetail}.</p>
        </div>
        <div className="md:col-span-3">
          <p className="kicker text-slate">Leistungen</p>
          <ul className="mt-4 space-y-2 text-[15px]">
            {services.map((service) => (
              <li key={service.slug}>
                <Link href={`/leistungen/${service.slug}`} className="hover:text-signal">{service.nav}</Link>
              </li>
            ))}
          </ul>
        </div>
        <div className="md:col-span-2">
          <p className="kicker text-slate">Seiten</p>
          <ul className="mt-4 space-y-2 text-[15px]">
            {nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="hover:text-signal">{item.label}</Link>
              </li>
            ))}
            <li><Link href="/impressum">Impressum</Link></li>
            <li><Link href="/datenschutz">Datenschutz</Link></li>
          </ul>
        </div>
        <div className="text-[15px] md:col-span-3">
          <p className="kicker text-slate">Kontakt</p>
          <p className="mt-4">{site.owner}</p>
          <p><a href={site.phoneHref}>{site.phone}</a></p>
          <p><a href={`mailto:${site.email}`}>{site.email}</a></p>
          <p className="mt-3">{site.street}<br />{site.zip} {site.city}</p>
          <p className="mt-3 text-slate">Mo–Fr 07:00–17:00 · Sa 07:00–12:00</p>
          <p className="mt-4 flex gap-4 text-slate">
            <a href={site.social.instagram}>Instagram</a>
            <a href={site.social.linkedin}>LinkedIn</a>
            <a href={site.social.facebook}>Facebook</a>
          </p>
        </div>
      </div>
      <p className="frame border-t border-white/10 py-4 text-[13px] text-slate">© 2026 {site.name}</p>
    </footer>
  );
}
