"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ServiceMark } from "@/components/service-mark";
import { asset } from "@/lib/asset";
import { services } from "@/lib/services";

function ServiceChapters() {
  return (
    <section id="leistungen" className="stage-mobile border-t border-white/10">
      <div className="frame py-16">
        <p className="kicker text-signal">Leistungen</p>
        <h2 className="display mt-4 text-[44px] md:text-[72px]">Acht Leistungen. Ein Messauftrag.</h2>
      </div>
      <ol>
        {services.map((service, index) => (
          <li key={service.slug} className="border-t border-white/10">
            <article className="frame grid gap-6 py-10 md:grid-cols-12 md:items-center">
              <div className="md:col-span-5">
                <p className="display text-[48px] text-white/20">{String(index + 1).padStart(2, "0")}</p>
                <h3 className="display mt-2 max-w-full text-[28px] break-words md:text-[34px]">{service.title}</h3>
                <p className="mt-4 text-[17px] leading-7 text-slate">{service.summary}</p>
                <p className="mt-3 text-[14px] text-slate">{service.points.slice(0, 3).map((point) => point.title).join(" · ")}</p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <Link href={`/leistungen/${service.slug}`} className="btn-signal">Leistung ansehen</Link>
                  <Link href="/kontakt" className="btn-ghost">Anfragen</Link>
                </div>
              </div>
              <div className="relative aspect-[4/3] overflow-hidden md:col-span-7">
                <Image src={asset(service.image)} alt={service.imageAlt} fill className="object-cover" sizes="(min-width: 768px) 58vw, 100vw" />
              </div>
            </article>
          </li>
        ))}
      </ol>
    </section>
  );
}

export function ServiceStage() {
  const ref = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const onScroll = () => {
      const box = node.getBoundingClientRect();
      const travel = node.offsetHeight - window.innerHeight;
      const progress = Math.min(1, Math.max(0, -box.top / Math.max(travel, 1)));
      setActive(Math.min(services.length - 1, Math.floor(progress * services.length)));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const jump = (index: number) => {
    const node = ref.current;
    if (!node) return;
    const travel = node.offsetHeight - window.innerHeight;
    const top = node.offsetTop + (index / services.length) * travel + 8;
    window.scrollTo({ top, behavior: "smooth" });
  };

  const service = services[active];

  return (
    <>
      <section ref={ref} className="stage-desktop relative" style={{ height: `${services.length * 100}vh` }} aria-label="Leistungen">
        <div className="sticky top-0 grid h-screen overflow-hidden bg-[#080b10] lg:grid-cols-2">
          <div className="relative">
            {services.map((item, index) => (
              <Image
                key={item.slug}
                src={asset(item.image)}
                alt={index === active ? item.imageAlt : ""}
                fill
                className={`object-cover transition-opacity duration-700 ${index === active ? "opacity-100" : "opacity-0"}`}
                sizes="50vw"
              />
            ))}
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[#080b10]/20 to-[#080b10]" />
            <ServiceMark slug={service.slug} className="absolute bottom-10 left-10 h-28 w-28 text-[#f4f0e6]/80" />
          </div>
          <div className="flex flex-col justify-center px-12 py-24">
            <p className="kicker text-signal">Leistungen</p>
            <p className="display mt-4 text-[112px] text-white/35">{String(active + 1).padStart(2, "0")}</p>
            <h2 className="display mt-2 max-w-xl text-[56px]">{service.title}</h2>
            <p className="mt-5 max-w-md text-[18px] leading-7 text-slate">{service.summary}</p>
            <p className="mt-4 max-w-md text-[14px] text-slate">
              {service.points.slice(0, 3).map((point) => point.title).join(" · ")}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href={`/leistungen/${service.slug}`} className="btn-signal">Leistung ansehen</Link>
              <Link href="/kontakt" className="btn-ghost">Angebot anfragen</Link>
            </div>
            <ol className="mt-10 flex gap-2">
              {services.map((item, index) => (
                <li key={item.slug}>
                  <button type="button" className="group block py-2" onClick={() => jump(index)} aria-label={item.title} aria-current={index === active}>
                    <span className={`block h-1 w-8 transition-colors ${index === active ? "bg-signal" : "bg-white/20 group-hover:bg-white/50"}`} />
                  </button>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>
      <ServiceChapters />
    </>
  );
}
