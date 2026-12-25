"use client";

import { useEffect } from "react";
import Lenis from "lenis";

export function MotionRoot({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fine = window.matchMedia("(pointer: fine)").matches;
    let lenis: Lenis | null = null;
    let raf = 0;

    if (!reduce) {
      document.documentElement.classList.add("lenis", "lenis-smooth");
      lenis = new Lenis({ duration: 1.05, smoothWheel: true, anchors: true });
      const loop = (time: number) => {
        lenis?.raf(time);
        raf = requestAnimationFrame(loop);
      };
      raf = requestAnimationFrame(loop);
    }

    const dot = document.createElement("div");
    const ring = document.createElement("div");
    dot.className = "cursor-dot";
    ring.className = "cursor-ring";
    const pos = { x: 0, y: 0, rx: 0, ry: 0 };

    const onMove = (event: PointerEvent) => {
      pos.x = event.clientX;
      pos.y = event.clientY;
      const target = event.target as HTMLElement | null;
      const hot = target?.closest("a, button");
      const typing = target?.closest("input, textarea, select");
      ring.classList.toggle("is-hot", Boolean(hot) && !typing);
      dot.style.opacity = typing ? "0" : "1";
      ring.style.opacity = typing ? "0" : "1";
    };

    let cursorRaf = 0;
    const follow = () => {
      pos.rx += (pos.x - pos.rx) * 0.18;
      pos.ry += (pos.y - pos.ry) * 0.18;
      dot.style.transform = `translate(${pos.x}px, ${pos.y}px) translate(-50%, -50%)`;
      ring.style.transform = `translate(${pos.rx}px, ${pos.ry}px) translate(-50%, -50%)`;
      cursorRaf = requestAnimationFrame(follow);
    };

    if (fine && !reduce) {
      document.body.classList.add("has-cursor");
      document.body.append(dot, ring);
      window.addEventListener("pointermove", onMove);
      cursorRaf = requestAnimationFrame(follow);
    }

    return () => {
      cancelAnimationFrame(raf);
      cancelAnimationFrame(cursorRaf);
      lenis?.destroy();
      document.documentElement.classList.remove("lenis", "lenis-smooth");
      window.removeEventListener("pointermove", onMove);
      document.body.classList.remove("has-cursor");
      dot.remove();
      ring.remove();
    };
  }, []);

  return children;
}
