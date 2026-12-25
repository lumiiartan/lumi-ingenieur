import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { JsonLd } from "@/components/json-ld";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { site } from "@/lib/site";
import "./globals.css";

const inter = Inter({
  subsets: ["latin", "latin-ext"],
  variable: "--font-sans",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Vermessungsbüro Langen | Ingenieurvermessung Frankfurt und Rhein-Main",
    template: "%s | lumi",
  },
  description:
    "Ingenieur- und Vermessungsbüro LUMI in Langen. Absteckung, Bestandsvermessung, Lageplan, Laserscanning und Wohnflächenberechnung in Frankfurt, Hessen und im Umkreis von 200 km.",
  alternates: { canonical: "/" },
  openGraph: {
    locale: "de_DE",
    type: "website",
    siteName: site.name,
    title: "Vermessungsbüro Langen | lumi",
    description:
      "Vermessung für Bau und Planung. Büro in Langen, Einsätze in Frankfurt und im Rhein-Main-Gebiet.",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="de" data-scroll-behavior="smooth" className={`${inter.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col">
        <a href="#inhalt" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:bg-white focus:px-3 focus:py-2">
          Zum Inhalt
        </a>
        <JsonLd />
        <SiteHeader />
        <main id="inhalt" className="flex-1">
          {children}
        </main>
        <SiteFooter />
      </body>
    </html>
  );
}
