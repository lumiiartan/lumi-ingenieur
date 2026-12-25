import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ServiceMark } from "@/components/service-mark";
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
    <Suspense fallback={<div className="shell py-28 text-slate">Leistung wird geladen.</div>}>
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
      <div className="relative min-h-[78vh] overflow-hidden">
        <Image src={asset(service.image)} alt={service.imageAlt} fill priority className="mask-in object-cover" sizes="100vw" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#080b10] via-[#080b10]/45 to-[#080b10]/25" />
        <div className="frame relative flex min-h-[78vh] flex-col justify-end pb-12 pt-32">
          <p className="kicker text-slate">
            <Link href="/leistungen" className="underline-offset-4 hover:underline">Leistungen</Link>
            <span aria-hidden="true"> / </span>
            {String(index + 1).padStart(2, "0")}
          </p>
          <div className="mt-6 flex items-end justify-between gap-6">
            <h1 className="display max-w-4xl text-[44px] md:text-[80px]">{service.title}</h1>
            <ServiceMark slug={service.slug} className="hidden h-24 w-24 text-[#f4f0e6] md:block" />
          </div>
          <p className="mt-6 max-w-2xl text-[18px] leading-7 text-slate">{service.intro}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/kontakt" className="btn-signal">{service.title} anfragen</Link>
            <Link href="/leistungen" className="btn-ghost">Alle Leistungen</Link>
          </div>
        </div>
      </div>

      <div className="shell py-16 md:py-24">
        <section className="grid gap-8 md:grid-cols-2">
          {service.points.map((point, pointIndex) => (
            <div key={point.title} className="border-t border-white/10 pt-4">
              <p className="text-[13px] text-signal">{String(pointIndex + 1).padStart(2, "0")}</p>
              <h2 className="mt-2 text-[24px]">{point.title}</h2>
              <p className="mt-2 text-[16px] leading-6 text-slate">{point.text}</p>
            </div>
          ))}
        </section>

        {service.note ? (
          <p className="mt-12 max-w-3xl border-l-2 border-signal pl-4 text-[16px] leading-6">{service.note}</p>
        ) : null}

        <section className="mt-16 grid gap-10 md:grid-cols-12">
          <h2 className="display text-[32px] md:col-span-4">Für wen</h2>
          <ul className="grid gap-3 text-[17px] md:col-span-7 md:col-start-6 md:grid-cols-2">
            {service.audience.map((item) => (
              <li key={item} className="border-t border-white/10 pt-3">{item}</li>
            ))}
          </ul>
        </section>

        <section className="mt-16">
          <h2 className="display text-[32px]">Ablauf</h2>
          <ol className="mt-6 grid gap-6 md:grid-cols-2">
            {service.steps.map((step, stepIndex) => (
              <li key={step.title} className="border-t border-white/10 pt-4">
                <p className="text-[14px] text-signal">{String(stepIndex + 1).padStart(2, "0")}</p>
                <h3 className="mt-1 text-[22px]">{step.title}</h3>
                <p className="mt-2 text-[16px] leading-6 text-slate">{step.text}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="mt-16">
          <h2 className="display text-[32px]">Fragen</h2>
          <dl className="mt-6 space-y-6">
            {service.faqs.map((faq) => (
              <div key={faq.q} className="border-t border-white/10 pt-4">
                <dt className="text-[20px]">{faq.q}</dt>
                <dd className="mt-2 max-w-3xl text-[16px] leading-6 text-slate">{faq.a}</dd>
              </div>
            ))}
          </dl>
        </section>

        <div className="mt-16 flex flex-col gap-4 border-t border-white/10 pt-8 md:flex-row md:items-center md:justify-between">
          <Link href="/kontakt" className="btn-signal">Angebot anfragen</Link>
          <Link href={`/leistungen/${next.slug}`} className="text-[16px] underline-offset-4 hover:underline">
            Nächste Leistung: {next.title}
          </Link>
        </div>
      </div>
    </article>
  );
}
