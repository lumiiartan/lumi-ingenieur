"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";
import { asset } from "@/lib/asset";
import { projects } from "@/lib/projects";

function pad(value: number) {
  return String(value).padStart(2, "0");
}

export function ProjectShowcase() {
  const labelId = useId();
  const [active, setActive] = useState(0);
  const [reduceMotion, setReduceMotion] = useState(false);
  const mobileTrack = useRef<HTMLDivElement>(null);
  const project = projects[active];

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduceMotion(media.matches);
    sync();
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    const track = mobileTrack.current;
    if (!track) return;

    const onScroll = () => {
      const cards = [...track.querySelectorAll<HTMLElement>("[data-project-card]")];
      if (cards.length === 0) return;
      const origin = track.getBoundingClientRect().left + 24;
      let nearest = 0;
      let distance = Number.POSITIVE_INFINITY;
      cards.forEach((card, index) => {
        const next = Math.abs(card.getBoundingClientRect().left - origin);
        if (next < distance) {
          distance = next;
          nearest = index;
        }
      });
      setActive(nearest);
    };

    track.addEventListener("scroll", onScroll, { passive: true });
    return () => track.removeEventListener("scroll", onScroll);
  }, []);

  const select = (index: number) => {
    const next = (index + projects.length) % projects.length;
    setActive(next);
  };

  const onListKey = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "ArrowDown" || event.key === "ArrowRight") {
      event.preventDefault();
      select(active + 1);
    }
    if (event.key === "ArrowUp" || event.key === "ArrowLeft") {
      event.preventDefault();
      select(active - 1);
    }
    if (event.key === "Home") {
      event.preventDefault();
      select(0);
    }
    if (event.key === "End") {
      event.preventDefault();
      select(projects.length - 1);
    }
  };

  return (
    <section id="projekte" className="project-showcase scroll-mt-24 py-24" aria-labelledby={labelId}>
      <div className="frame flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="kicker text-signal">Projekte</p>
          <h2 id={labelId} className="display mt-3 text-[42px] md:text-[68px]">
            Ausgeführte Aufträge
          </h2>
          <p className="mt-5 max-w-xl text-[17px] leading-7 text-slate">
            Neun Aufträge aus Tiefbau, Hochbau, Bestand und privaten Vorhaben. Ort, Leistung und Aufnahme stehen direkt am Projekt.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <p className="text-[13px] tracking-[0.16em] text-slate uppercase">
            {pad(projects.length)} Aufträge
          </p>
          <Link href="/projekte" className="btn-ghost">
            Alle Projekte
          </Link>
        </div>
      </div>

      <div className="project-showcase-desktop frame mt-12">
        <div className="grid items-stretch gap-8 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="project-index" role="list" aria-label="Aufträge" onKeyDown={onListKey}>
              {projects.map((item, index) => {
                const selected = index === active;
                return (
                  <button
                    key={item.slug}
                    id={`project-option-${item.slug}`}
                    type="button"
                    aria-current={selected ? "true" : undefined}
                    className={`project-index-item ${selected ? "is-active" : ""}`}
                    onMouseEnter={() => setActive(index)}
                    onFocus={() => setActive(index)}
                    onClick={() => setActive(index)}
                  >
                    <span className="project-index-num">{pad(index + 1)}</span>
                    <span className="min-w-0">
                      <span className="block text-[12px] tracking-[0.14em] text-slate uppercase">
                        {item.category} · {item.place}
                      </span>
                      <span className="mt-1 block text-[18px] leading-6 text-[#ffffff]">{item.title}</span>
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-7">
            <article className="project-stage">
              <Link href={`/projekte#${project.slug}`} className="project-stage-media survey-frame group block">
                {projects.map((item, index) => (
                  <Image
                    key={item.slug}
                    src={asset(item.image)}
                    alt={index === active ? item.imageAlt : ""}
                    fill
                    className={`object-cover ${reduceMotion ? "" : "transition-[opacity,transform] duration-700"} ${
                      index === active ? "scale-100 opacity-100" : "scale-[1.04] opacity-0"
                    }`}
                    sizes="(min-width: 1024px) 54vw, 100vw"
                  />
                ))}
                <span className="project-stage-count">
                  {pad(active + 1)} / {pad(projects.length)}
                </span>
                <span className="project-stage-open">Auftrag öffnen</span>
              </Link>

              <div className="project-stage-copy">
                <p className="kicker text-signal">
                  {project.category} · {project.place}
                </p>
                <h3 className="display mt-3 text-[32px] md:text-[40px]">{project.title}</h3>
                <p className="project-stage-text mt-4 max-w-xl text-[16px] leading-7 text-slate">{project.text}</p>
                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <Link href={`/projekte#${project.slug}`} className="btn-signal">
                    Auftrag ansehen
                  </Link>
                  <div className="flex gap-2">
                    <button type="button" className="project-step" onClick={() => select(active - 1)}>
                      Zurück
                    </button>
                    <button type="button" className="project-step" onClick={() => select(active + 1)}>
                      Weiter
                    </button>
                  </div>
                </div>
              </div>
            </article>
          </div>
        </div>
      </div>

      <div className="project-showcase-mobile mt-10">
        <div ref={mobileTrack} className="project-rail" aria-label="Aufträge zum Wischen">
          {projects.map((item, index) => (
            <article key={item.slug} data-project-card className="project-rail-card">
              <Link href={`/projekte#${item.slug}`} className="block">
                <div className="survey-frame relative aspect-[4/3] overflow-hidden">
                  <Image src={asset(item.image)} alt={item.imageAlt} fill className="object-cover" sizes="86vw" />
                  <span className="project-stage-count">
                    {pad(index + 1)} / {pad(projects.length)}
                  </span>
                </div>
                <p className="mt-4 text-[12px] tracking-[0.14em] text-slate uppercase">
                  {item.category} · {item.place}
                </p>
                <h3 className="mt-2 text-[24px] leading-7">{item.title}</h3>
                <p className="mt-3 line-clamp-3 text-[15px] leading-6 text-slate">{item.text}</p>
                <span className="mt-4 inline-flex text-[15px] text-signal">Auftrag ansehen</span>
              </Link>
            </article>
          ))}
        </div>
        <div className="frame mt-5 flex items-center justify-between gap-4">
          <p className="text-[13px] tracking-[0.14em] text-slate uppercase">
            {pad(active + 1)} / {pad(projects.length)}
          </p>
          <div className="flex gap-1.5" aria-hidden="true">
            {projects.map((item, index) => (
              <span key={item.slug} className={`h-1 w-5 ${index === active ? "bg-signal" : "bg-white/20"}`} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
