import Image from "next/image";
import Link from "next/link";
import { asset } from "@/lib/asset";
import { nav, site } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="mt-auto bg-deep text-white">
      <div className="shell grid gap-10 py-16 md:grid-cols-3">
        <div>
          <Image
            src={asset("/brand/logo-primary-white.png")}
            alt={site.name}
            width={220}
            height={80}
            className="h-16 w-auto"
          />
          <p className="mt-6 max-w-xs text-[15px] text-sky">{site.claim}</p>
        </div>
        <div>
          <p className="text-[15px] text-sky">Seiten</p>
          <ul className="mt-3 space-y-2 text-[15px]">
            {nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="hover:text-sky">
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/impressum">Impressum</Link>
            </li>
            <li>
              <Link href="/datenschutz">Datenschutz</Link>
            </li>
          </ul>
        </div>
        <div className="text-[15px]">
          <p className="text-sky">Kontakt</p>
          <p className="mt-3">{site.owner}</p>
          <p>
            <a href={site.phoneHref}>{site.phone}</a>
          </p>
          <p>
            <a href={`mailto:${site.email}`}>{site.email}</a>
          </p>
          <p className="mt-3">
            {site.street}
            <br />
            {site.zip} {site.city}
          </p>
          <p className="mt-4 text-sky">
            {site.hours[0].days}: {site.hours[0].time}
          </p>
          <p className="mt-4 flex gap-4 text-sky">
            <a href={site.social.instagram} className="hover:text-white">
              Instagram
            </a>
            <a href={site.social.linkedin} className="hover:text-white">
              LinkedIn
            </a>
            <a href={site.social.facebook} className="hover:text-white">
              Facebook
            </a>
          </p>
        </div>
      </div>
      <div className="border-t border-white/15">
        <p className="shell py-4 text-[14px] text-sky">
          © 2026 {site.name}
        </p>
      </div>
    </footer>
  );
}
