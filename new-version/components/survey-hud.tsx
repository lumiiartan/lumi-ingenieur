"use client";

import { useEffect, useRef } from "react";
import { formatMetres } from "@/lib/geo";

/**
 * Crosshair and coordinate readout over the hero photograph, like the display of a total station.
 * The readout starts at the office position (ETRS89 / UTM 32) and follows the pointer in metres.
 * Purely decorative: hidden from assistive technology.
 */
export function SurveyHud({ east, north }: { east: number; north: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const eastRef = useRef<HTMLSpanElement>(null);
  const northRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const node = ref.current;
    const host = node?.parentElement;
    if (!node || !host) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fine = window.matchMedia("(pointer: fine)").matches;
    if (reduce || !fine) return;

    const state = { x: 0.62, y: 0.42, tx: 0.62, ty: 0.42 };
    let raf = 0;
    let running = false;

    const render = () => {
      state.x += (state.tx - state.x) * 0.14;
      state.y += (state.ty - state.y) * 0.14;
      node.style.setProperty("--x", `${state.x * 100}%`);
      node.style.setProperty("--y", `${state.y * 100}%`);
      const box = host.getBoundingClientRect();
      // 1 px on screen is shown as 2 cm on the ground.
      const dx = (state.x - 0.62) * box.width * 0.02;
      const dy = (state.y - 0.42) * box.height * 0.02;
      if (eastRef.current) eastRef.current.textContent = formatMetres(east + dx);
      if (northRef.current) northRef.current.textContent = formatMetres(north - dy);
      if (Math.abs(state.tx - state.x) > 0.0005 || Math.abs(state.ty - state.y) > 0.0005) {
        raf = requestAnimationFrame(render);
      } else {
        running = false;
      }
    };

    const kick = () => {
      if (running) return;
      running = true;
      raf = requestAnimationFrame(render);
    };

    const onMove = (event: PointerEvent) => {
      const box = host.getBoundingClientRect();
      state.tx = Math.min(0.97, Math.max(0.03, (event.clientX - box.left) / box.width));
      state.ty = Math.min(0.94, Math.max(0.06, (event.clientY - box.top) / box.height));
      node.classList.add("is-tracking");
      kick();
    };
    const onLeave = () => {
      state.tx = 0.62;
      state.ty = 0.42;
      node.classList.remove("is-tracking");
      kick();
    };

    host.addEventListener("pointermove", onMove);
    host.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(raf);
      host.removeEventListener("pointermove", onMove);
      host.removeEventListener("pointerleave", onLeave);
    };
  }, [east, north]);

  return (
    <div ref={ref} className="hud" aria-hidden="true">
      <span className="hud-line hud-line-x" />
      <span className="hud-line hud-line-y" />
      <span className="hud-reticle">
        <svg viewBox="0 0 48 48">
          <circle cx="24" cy="24" r="17" fill="none" stroke="currentColor" strokeWidth="1" />
          <path d="M24 0v14M24 34v14M0 24h14M34 24h14" stroke="currentColor" strokeWidth="1" />
          <circle cx="24" cy="24" r="2.5" fill="#FA4616" />
        </svg>
      </span>
      <span className="hud-readout num">
        <span className="hud-row">
          <span className="hud-key">E</span>
          <span ref={eastRef}>{formatMetres(east)}</span>
        </span>
        <span className="hud-row">
          <span className="hud-key">N</span>
          <span ref={northRef}>{formatMetres(north)}</span>
        </span>
        <span className="hud-meta">ETRS89 · UTM 32N</span>
      </span>
    </div>
  );
}
