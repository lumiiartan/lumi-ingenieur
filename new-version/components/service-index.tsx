"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Arrow, Icon, pad } from "@/components/brand";
import type { AudienceKey, CatalogService, GroupKey } from "@/lib/catalog";

type Props = {
  services: CatalogService[];
  groups: { key: GroupKey; title: string; lead: string }[];
  audiences: { key: AudienceKey; label: string; short: string }[];
  previews: Record<string, React.ReactNode>;
};

/**
 * The service index: grouped rows, a "who are you" filter, and on desktop a photo that follows
 * the pointer over the list.
 */
export function ServiceIndex({ services, groups, audiences, previews }: Props) {
  const [audience, setAudience] = useState<AudienceKey | "alle">("alle");
  const [hovered, setHovered] = useState<string | null>(null);
  const preview = useRef<HTMLDivElement>(null);
  const list = useRef<HTMLDivElement>(null);

  const matches = (service: CatalogService) => audience === "alle" || service.audiences.includes(audience);
  const count = services.filter(matches).length;

  useEffect(() => {
    const host = list.current;
    const node = preview.current;
    if (!host || !node) return;
    if (!window.matchMedia("(pointer: fine) and (min-width: 1100px)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const pos = { x: 0, y: 0, tx: 0, ty: 0 };
    let raf = 0;
    const loop = () => {
      pos.x += (pos.tx - pos.x) * 0.16;
      pos.y += (pos.ty - pos.y) * 0.16;
      node.style.transform = `translate3d(${pos.x}px, ${pos.y}px, 0)`;
      raf = requestAnimationFrame(loop);
    };
    const onMove = (event: PointerEvent) => {
      const box = host.getBoundingClientRect();
      pos.tx = event.clientX - box.left + 32;
      pos.ty = event.clientY - box.top - 120;
      if (!raf) {
        pos.x = pos.tx;
        pos.y = pos.ty;
        raf = requestAnimationFrame(loop);
      }
    };
    const onLeave = () => {
      cancelAnimationFrame(raf);
      raf = 0;
    };
    host.addEventListener("pointermove", onMove);
    host.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(raf);
      host.removeEventListener("pointermove", onMove);
      host.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <div className="service-index">
      <div className="audience-filter" role="group" aria-label="Leistungen nach Auftraggeber filtern">
        <p className="small">Für wen?</p>
        <div className="chips">
          <button type="button" className="chip" aria-pressed={audience === "alle"} onClick={() => setAudience("alle")}>
            Alle
          </button>
          {audiences.map((item) => (
            <button key={item.key} type="button" className="chip" aria-pressed={audience === item.key} onClick={() => setAudience(item.key)} title={item.label}>
              {item.short}
            </button>
          ))}
        </div>
        <p className="small audience-count num" aria-live="polite">
          {audience === "alle" ? `${count} Leistungen` : `${count} von ${services.length} Leistungen passen`}
        </p>
      </div>

      <div className="service-groups" ref={list} onMouseLeave={() => setHovered(null)}>
        {groups.map((group) => (
          <div key={group.key} className="service-group">
            <div className="service-group-head">
              <h3>{group.title}</h3>
              <p className="small">{group.lead}</p>
            </div>
            <ul>
              {services
                .filter((service) => service.group === group.key)
                .map((service) => {
                  const match = matches(service);
                  return (
                    <li key={service.slug} className={`service-row ${match ? "" : "is-muted"}`} onMouseEnter={() => setHovered(service.slug)}>
                      <Link href={`/leistungen/${service.slug}/`} tabIndex={match ? undefined : -1} aria-hidden={match ? undefined : true}>
                        <span className="service-row-num num">{pad(service.index + 1)}</span>
                        <Icon name={service.icon} className="service-row-icon" />
                        <span className="service-row-title">{service.title}</span>
                        <span className="service-row-value">{service.value}</span>
                        <Arrow className="service-row-arrow" />
                      </Link>
                    </li>
                  );
                })}
            </ul>
          </div>
        ))}
        <div ref={preview} className={`service-preview ${hovered ? "is-visible" : ""}`} aria-hidden="true">
          {services.map((service) => (
            <div key={service.slug} className={`service-preview-img ${hovered === service.slug ? "is-current" : ""}`}>
              {previews[service.slug]}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
