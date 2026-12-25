import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { asset } from "@/lib/asset";
import { getService, services } from "@/lib/services";

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) return {};
  return {
    title: service.seoTitle,
    description: service.seoDescription,
    alternates: { canonical: `/leistungen/${service.slug}` },
  };
}

export default function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  return (
    <Suspense fallback={<div className="shell py-16 text-slate">Leistung wird geladen.</div>}>
      <ServiceContent params={params} />
    </Suspense>
  );
}

async function ServiceContent({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();
  const index = services.findIndex((item) => item.slug === service.slug);
  const next = services[(index + 1) % services.length];

  return (
    <article>
      <div className="shell py-14 md:py-20">
        <p className="text-[14px] text-slate">
          <Link href="/leistungen" className="underline-offset-4 hover:underline">
            Leistungen
          </Link>
          <span aria-hidden="true"> / </span>
          {String(index + 1).padStart(2, "0")}
        </p>
        <h1 className="mt-4 max-w-4xl text-[40px] leading-[1.02] md:text-[64px]">{service.title}</h1>
        <p className="mt-6 max-w-2xl text-[18px] leading-7">{service.intro}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/kontakt" className="inline-flex h-12 items-center bg-deep px-5 text-[16px] text-white transition-colors hover:bg-mid">
            {service.title} anfragen
          </Link>
          <Link href="/leistungen" className="inline-flex h-12 items-center border border-deep px-5 text-[16px] text-deep transition-colors hover:bg-mist">
            Alle Leistungen
          </Link>
        </div>
      </div>

      <div className="shell">
        <div className="relative aspect-[16/9] bg-mist">
          <Image src={asset(service.image)} alt={service.imageAlt} fill className="object-cover" sizes="(min-width: 768px) 1180px, 100vw" priority />
        </div>
      </div>

      <div className="shell py-16 md:py-20">
        <section className="grid gap-8 md:grid-cols-2">
          {service.points.map((point) => (
            <div key={point.title} className="border-t border-stone pt-4">
              <h2 className="text-[22px]">{point.title}</h2>
              <p className="mt-2 text-[16px] leading-6 text-slate">{point.text}</p>
            </div>
          ))}
        </section>

        {service.note ? (
          <p className="mt-12 max-w-3xl border-l-2 border-signal pl-4 text-[16px] leading-6 text-ink">{service.note}</p>
        ) : null}

        <section className="mt-16 grid gap-10 md:grid-cols-12">
          <h2 className="text-[28px] md:col-span-4">Für wen</h2>
          <ul className="grid gap-3 text-[17px] md:col-span-7 md:col-start-6 md:grid-cols-2">
            {service.audience.map((item) => (
              <li key={item} className="border-t border-stone pt-3">
                {item}
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-16">
          <h2 className="text-[28px]">Ablauf</h2>
          <ol className="mt-6 grid gap-6 md:grid-cols-2">
            {service.steps.map((step, stepIndex) => (
              <li key={step.title} className="border-t border-stone pt-4">
                <p className="text-[14px] text-slate">{String(stepIndex + 1).padStart(2, "0")}</p>
                <h3 className="mt-1 text-[20px]">{step.title}</h3>
                <p className="mt-2 text-[16px] leading-6 text-slate">{step.text}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="mt-16">
          <h2 className="text-[28px]">Fragen</h2>
          <dl className="mt-6 space-y-6">
            {service.faqs.map((faq) => (
              <div key={faq.q} className="border-t border-stone pt-4">
                <dt className="text-[18px] text-deep">{faq.q}</dt>
                <dd className="mt-2 max-w-3xl text-[16px] leading-6 text-slate">{faq.a}</dd>
              </div>
            ))}
          </dl>
        </section>

        <div className="mt-16 flex flex-col gap-4 border-t border-stone pt-8 md:flex-row md:items-center md:justify-between">
          <Link href="/kontakt" className="inline-flex h-12 items-center bg-deep px-5 text-white transition-colors hover:bg-mid">
            Angebot anfragen
          </Link>
          <Link href={`/leistungen/${next.slug}`} className="text-[16px] text-deep underline-offset-4 hover:underline">
            Nächste Leistung: {next.title}
          </Link>
        </div>
      </div>
    </article>
  );
}
