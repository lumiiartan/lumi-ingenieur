import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/reveal";
import { asset } from "@/lib/asset";
import type { Service } from "@/lib/services";

export function ServiceRows({
  services,
  startIndex = 0,
}: {
  services: Service[];
  startIndex?: number;
}) {
  return (
    <ul>
      {services.map((service, offset) => {
        const index = startIndex + offset + 1;
        const reverse = offset % 2 === 1;
        return (
          <li key={service.slug} className="border-t border-stone">
            <Reveal>
              <article className="grid items-center gap-8 py-10 md:grid-cols-12 md:gap-10 md:py-14">
                <Link
                  href={`/leistungen/${service.slug}`}
                  className={`group relative block aspect-[4/3] overflow-hidden bg-mist md:col-span-6 ${
                    reverse ? "md:col-start-7" : "md:col-start-1"
                  }`}
                >
                  <Image
                    src={asset(service.image)}
                    alt={service.imageAlt}
                    fill
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.035]"
                    sizes="(min-width: 768px) 50vw, 100vw"
                  />
                </Link>
                <div className={`md:col-span-5 md:row-start-1 ${reverse ? "md:col-start-1" : "md:col-start-8"}`}>
                  <p className="text-[14px] tracking-[0.08em] text-slate">{String(index).padStart(2, "0")}</p>
                  <h3 className="mt-3 text-[30px] leading-[1.05] md:text-[40px]">
                    <Link href={`/leistungen/${service.slug}`} className="transition-colors hover:text-mid">
                      {service.title}
                    </Link>
                  </h3>
                  <p className="mt-4 max-w-md text-[17px] leading-7 text-slate">{service.summary}</p>
                  <p className="mt-4 max-w-md text-[14px] leading-6 text-slate">
                    {service.points
                      .slice(0, 3)
                      .map((point) => point.title)
                      .join(" · ")}
                  </p>
                  <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-[15px]">
                    <Link href={`/leistungen/${service.slug}`} className="text-deep underline-offset-4 hover:underline">
                      Leistung ansehen
                    </Link>
                    <Link href="/kontakt" className="text-deep underline-offset-4 hover:underline">
                      Angebot anfragen
                    </Link>
                  </div>
                </div>
              </article>
            </Reveal>
          </li>
        );
      })}
    </ul>
  );
}
