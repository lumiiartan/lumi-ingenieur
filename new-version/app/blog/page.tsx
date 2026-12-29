import type { Metadata } from "next";
import Link from "next/link";
import { Page } from "@/components/page";

// The former guide had no posts. As on the original site, /blog leads to the services.
export const metadata: Metadata = {
  title: "Leistungen",
  robots: { index: false, follow: true },
  alternates: { canonical: "/leistungen" },
};

export default function BlogPage() {
  const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
  return (
    <Page>
      <meta httpEquiv="refresh" content={`0; url=${base}/leistungen/`} />
      <section className="page-hero">
        <div className="wrap">
          <p className="lead">
            Diese Seite ist umgezogen. <Link href="/leistungen/">Zu den Leistungen</Link>
          </p>
        </div>
      </section>
    </Page>
  );
}
