"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { asset } from "@/lib/asset";
import { projectCategories, projects } from "@/lib/projects";

function pad(value: number) {
  return String(value).padStart(2, "0");
}

export function ProjectArchive() {
  const [category, setCategory] = useState("Alle");
  const [target, setTarget] = useState<string | null>(null);
  const listStart = useRef<HTMLDivElement>(null);
  const filterRow = useRef<HTMLDivElement>(null);
  const scrollAfterFilter = useRef(false);

  const visible = useMemo(
    () => (category === "Alle" ? projects : projects.filter((project) => project.category === category)),
    [category],
  );

  useEffect(() => {
    const sync = () => {
      const slug = window.location.hash.replace("#", "");
      setTarget(slug || null);
      if (slug) setCategory("Alle");
    };
    sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, []);

  useEffect(() => {
    if (!target) return;
    const node = document.getElementById(target);
    if (!node) return;
    const frame = requestAnimationFrame(() => {
      node.scrollIntoView({ block: "start", behavior: "smooth" });
    });
    return () => cancelAnimationFrame(frame);
  }, [target]);

  useEffect(() => {
    if (!scrollAfterFilter.current) return;
    scrollAfterFilter.current = false;

    const scrollToList = () => {
      const node = listStart.current;
      if (!node) return;
      const margin = window.innerWidth >= 768 ? 188 : 140;
      const top = window.scrollY + node.getBoundingClientRect().top - margin;
      window.scrollTo(0, Math.max(0, top));
    };

    const row = filterRow.current;
    const active = row?.querySelector<HTMLElement>("[aria-selected='true']");
    if (row && active) {
      row.scrollTo({
        left: active.offsetLeft - row.clientWidth / 2 + active.clientWidth / 2,
        behavior: "smooth",
      });
    }

    scrollToList();
    const frame = requestAnimationFrame(scrollToList);
    const timer = window.setTimeout(scrollToList, 120);
    return () => {
      cancelAnimationFrame(frame);
      window.clearTimeout(timer);
    };
  }, [category, visible.length]);

  const chooseCategory = (item: string) => {
    scrollAfterFilter.current = true;
    setCategory(item);
    if (window.location.hash) {
      const url = `${window.location.pathname}${window.location.search}`;
      window.history.replaceState(null, "", url);
      setTarget(null);
    }
  };

  return (
    <div>
      <div className="project-filter-bar">
        <div className="frame flex flex-col gap-3 py-4 md:flex-row md:items-center md:justify-between">
          <div ref={filterRow} className="project-filters" role="tablist" aria-label="Aufträge nach Leistung filtern">
            {["Alle", ...projectCategories].map((item) => {
              const count = item === "Alle" ? projects.length : projects.filter((project) => project.category === item).length;
              const selected = category === item;
              return (
                <button
                  key={item}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  className={`project-filter ${selected ? "is-active" : ""}`}
                  onClick={() => chooseCategory(item)}
                >
                  {item}
                  <span>{pad(count)}</span>
                </button>
              );
            })}
          </div>
          <p className="hidden shrink-0 whitespace-nowrap text-[13px] tracking-[0.14em] text-slate uppercase md:block" aria-live="polite">
            {pad(visible.length)} sichtbar
          </p>
        </div>
      </div>

      <div ref={listStart} className="project-list-start" />
      <ol>
        {visible.map((project) => {
          const index = projects.findIndex((item) => item.slug === project.slug);
          const featured = target === project.slug;
          return (
            <li key={project.slug}>
              <article
                id={project.slug}
                className={`project-dossier ${featured ? "is-target" : ""}`}
              >
                <div className="frame grid gap-8 py-12 lg:grid-cols-12 lg:items-center lg:py-16">
                  <div className={`survey-frame relative aspect-[16/10] overflow-hidden lg:col-span-7 ${index % 2 === 1 ? "lg:order-2" : ""}`}>
                    <Image
                      src={asset(project.image)}
                      alt={project.imageAlt}
                      fill
                      priority={index === 0}
                      className="object-cover"
                      sizes="(min-width: 1024px) 54vw, 100vw"
                    />
                    <span className="project-stage-count">{pad(index + 1)}</span>
                  </div>
                  <div className="lg:col-span-5">
                    <p className="display text-[48px] text-white/55">{pad(index + 1)}</p>
                    <p className="kicker mt-3 text-signal">
                      {project.category} · {project.place}
                    </p>
                    <h2 className="display mt-3 text-[32px] md:text-[42px]">{project.title}</h2>
                    <p className="mt-4 text-[16px] leading-7 text-slate">{project.text}</p>
                    <Link href="/kontakt" className="btn-ghost mt-6">
                      Ähnliches Vorhaben anfragen
                    </Link>
                  </div>
                </div>
              </article>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
