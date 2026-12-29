import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import { ActionBar } from "@/components/action-bar";
import { ringPaths, quadrantPath } from "@/components/brand";
import { OrganizationJsonLd } from "@/components/json-ld";
import { MotionObserver } from "@/components/motion";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { site } from "@/lib/catalog";
import { formatDegrees } from "@/lib/geo";
import "./css/base.css";
import "./css/components.css";
import "./css/sections.css";
import "./css/pages.css";
import "./css/motion.css";

// Inter is the brand's working typeface. The optical size axis gives the Inter Display cut at headline sizes.
const inter = Inter({
  subsets: ["latin", "latin-ext"],
  axes: ["opsz"],
  variable: "--font-inter",
  display: "swap",
});

// The new version is a preview next to the live site. Keep it out of search results
// until it replaces the original: build with NEXT_PUBLIC_INDEXABLE=true to allow indexing.
const indexable = process.env.NEXT_PUBLIC_INDEXABLE === "true";

export const viewport: Viewport = {
  themeColor: "#ffffff",
  colorScheme: "light",
};

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Vermessungsbüro Langen | Ingenieurvermessung Frankfurt und Rhein-Main",
    template: "%s | lumi",
  },
  description:
    "Ingenieur- und Vermessungsbüro LUMI in Langen. Absteckung, Bestandsvermessung, Lageplan, Laserscanning und Wohnflächenberechnung in Frankfurt, Hessen und im Umkreis von 200 km.",
  alternates: { canonical: "/" },
  robots: indexable ? { index: true, follow: true } : { index: false, follow: false },
  openGraph: {
    locale: "de_DE",
    type: "website",
    siteName: site.name,
    title: "Vermessungsbüro Langen | lumi",
    description: "Vermessung für Bau und Planung. Büro in Langen, Einsätze in Frankfurt und im Rhein-Main-Gebiet.",
  },
};

const introScript = `try{var d=document.documentElement;d.classList.add('js');if(!sessionStorage.getItem('lumi-intro')&&!matchMedia('(prefers-reduced-motion: reduce)').matches){d.classList.add('intro');sessionStorage.setItem('lumi-intro','1');setTimeout(function(){d.classList.remove('intro')},4200)}}catch(e){}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="de" className={inter.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: introScript }} />
      </head>
      <body>
        <a href="#inhalt" className="skip-link">
          Zum Inhalt
        </a>
        <div className="intro-screen" aria-hidden="true">
          <svg viewBox="0 0 290 290" className="intro-symbol">
            {ringPaths.map((d, index) => (
              <path key={d} d={d} fill="#ffffff" style={{ ["--i" as string]: index }} />
            ))}
            <path d={quadrantPath} fill="#FA4616" className="intro-quadrant" />
          </svg>
          <p className="intro-coords num">
            {formatDegrees(site.geo.lat, "N", "S")} · {formatDegrees(site.geo.lng, "O", "W")}
          </p>
        </div>
        <OrganizationJsonLd />
        <SiteHeader />
        <main id="inhalt">{children}</main>
        <SiteFooter />
        <ActionBar />
        <MotionObserver />
      </body>
    </html>
  );
}
