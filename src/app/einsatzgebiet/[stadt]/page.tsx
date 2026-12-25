import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { cities, getCity } from "@/lib/cities";
import { projects } from "@/lib/projects";
import { services } from "@/lib/services";

export function generateStaticParams() {
  return cities.map((city) => ({ stadt: city.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ stadt: string }> }): Promise<Metadata> {
  const { stadt } = await params;
  const city = getCity(stadt);
  if (!city) return {};
  return {
    title: city.seoTitle,
    description: city.seoDescription,
    alternates: { canonical: `/einsatzgebiet/${city.slug}` },
  };
}

export default function CityPage({ params }: { params: Promise<{ stadt: string }> }) {
  return (
    <Suspense fallback={<div className="shell py-16 text-slate">Seite wird geladen.</div>}>
      <CityContent params={params} />
    </Suspense>
  );
}

async function CityContent({ params }: { params: Promise<{ stadt: string }> }) {
  const { stadt } = await params;
  const city = getCity(stadt);
  if (!city) notFound();
  const localProjects = projects.filter((project) => city.projectSlugs.includes(project.slug));

  return (
    <article className="shell py-16">
      <p className="text-[14px] text-slate">
        <Link href="/einsatzgebiet">Einsatzgebiet</Link>
      </p>
      <h1 className="mt-4 max-w-3xl text-[40px] leading-[1.08] md:text-[56px]">Vermessung in {city.name}</h1>
      <p className="mt-6 max-w-2xl text-[18px]">{city.lead}</p>
      {city.body.map((paragraph) => (
        <p key={paragraph} className="mt-4 max-w-2xl text-[17px]">
          {paragraph}
        </p>
      ))}

      <section className="mt-14">
        <h2 className="text-[28px]">Leistungen vor Ort</h2>
        <ul className="mt-4 grid gap-2 md:grid-cols-2">
          {services.map((service) => (
            <li key={service.slug}>
              <Link href={`/leistungen/${service.slug}`} className="text-deep underline-offset-4 hover:underline">
                {service.title}
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {localProjects.length > 0 ? (
        <section className="mt-14">
          <h2 className="text-[28px]">Projekte in der Nähe</h2>
          <ul className="mt-4 space-y-4">
            {localProjects.map((project) => (
              <li key={project.slug} className="border-t border-stone pt-4">
                <h3 className="text-[20px]">{project.title}</h3>
                <p className="mt-1 text-[16px] text-slate">{project.text}</p>
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      <section className="mt-14">
        <h2 className="text-[28px]">Umgebung</h2>
        <p className="mt-3 text-[17px]">{city.nearby.join(", ")}</p>
      </section>

      <Link href="/kontakt" className="mt-12 inline-flex h-12 items-center bg-deep px-5 text-white hover:bg-mid">
        Termin in {city.name} anfragen
      </Link>
    </article>
  );
}
