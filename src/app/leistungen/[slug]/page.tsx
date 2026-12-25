import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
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

  return (
    <article className="shell py-16">
      <p className="text-[14px] text-slate">
        <Link href="/leistungen">Leistungen</Link>
      </p>
      <h1 className="mt-4 max-w-3xl text-[40px] leading-[1.08] md:text-[56px]">{service.title}</h1>
      <p className="mt-6 max-w-2xl text-[18px]">{service.intro}</p>
      <div className="relative mt-10 aspect-[16/8] bg-mist">
        <Image src={service.image} alt={service.imageAlt} fill className="object-cover" sizes="100vw" priority />
      </div>

      <section className="mt-16 grid gap-8 md:grid-cols-2">
        {service.points.map((point) => (
          <div key={point.title} className="border-t border-stone pt-4">
            <h2 className="text-[22px]">{point.title}</h2>
            <p className="mt-2 text-[16px] text-slate">{point.text}</p>
          </div>
        ))}
      </section>

      {service.note ? (
        <p className="mt-12 max-w-3xl border-l-2 border-deep pl-4 text-[16px] text-ink">{service.note}</p>
      ) : null}

      <section className="mt-16">
        <h2 className="text-[28px]">Für wen</h2>
        <ul className="mt-4 grid gap-2 text-[17px] md:grid-cols-2">
          {service.audience.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>

      <section className="mt-16">
        <h2 className="text-[28px]">Ablauf</h2>
        <ol className="mt-6 grid gap-6 md:grid-cols-2">
          {service.steps.map((step, index) => (
            <li key={step.title} className="border-t border-stone pt-4">
              <p className="text-[14px] text-slate">{index + 1}</p>
              <h3 className="mt-1 text-[20px]">{step.title}</h3>
              <p className="mt-2 text-[16px] text-slate">{step.text}</p>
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
              <dd className="mt-2 text-[16px] text-slate">{faq.a}</dd>
            </div>
          ))}
        </dl>
      </section>

      <p className="mt-16">
        <Link href="/kontakt" className="inline-flex h-12 items-center bg-deep px-5 text-white hover:bg-mid">
          {service.title} anfragen
        </Link>
      </p>
    </article>
  );
}
