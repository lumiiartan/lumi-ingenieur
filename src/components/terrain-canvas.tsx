"use client";

import { useEffect, useRef } from "react";

export function TerrainCanvas() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const context = canvas.getContext("2d");
    if (!context) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const pointer = { x: 0.72, y: 0.42 };
    let frame = 0;
    let raf = 0;
    let visible = true;

    const resize = () => {
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(canvas.clientWidth * ratio);
      canvas.height = Math.floor(canvas.clientHeight * ratio);
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
    };

    const onMove = (event: PointerEvent) => {
      const box = canvas.getBoundingClientRect();
      pointer.x = (event.clientX - box.left) / Math.max(box.width, 1);
      pointer.y = (event.clientY - box.top) / Math.max(box.height, 1);
    };

    const draw = () => {
      const width = canvas.clientWidth;
      const height = canvas.clientHeight;
      context.clearRect(0, 0, width, height);
      const cx = width * (0.68 + (pointer.x - 0.5) * 0.06);
      const cy = height * (0.48 + (pointer.y - 0.5) * 0.06);
      const t = reduce ? 0 : frame / 110;

      for (let ring = 0; ring < 18; ring += 1) {
        context.beginPath();
        const radius = 24 + ring * 28;
        for (let step = 0; step <= 90; step += 1) {
          const angle = (step / 90) * Math.PI * 2;
          const wobble = Math.sin(angle * 3 + t + ring * 0.32) * (5 + ring * 0.65);
          const x = cx + Math.cos(angle) * (radius + wobble) * 1.45;
          const y = cy + Math.sin(angle) * (radius + wobble) * 0.72;
          if (step === 0) context.moveTo(x, y);
          else context.lineTo(x, y);
        }
        context.strokeStyle = `rgba(188, 208, 230, ${0.07 + ring * 0.012})`;
        context.lineWidth = 1;
        context.stroke();
      }

      if (width >= 768) {
        const pinX = width * Math.min(0.92, Math.max(0.55, pointer.x));
        const pinY = height * Math.min(0.72, Math.max(0.22, pointer.y));
        context.beginPath();
        context.arc(pinX, pinY, 4.5, 0, Math.PI * 2);
        context.fillStyle = "#fa4616";
        context.fill();
        context.beginPath();
        context.moveTo(pinX, pinY + 5);
        context.lineTo(pinX, pinY + 26);
        context.strokeStyle = "#fa4616";
        context.stroke();
      }

      frame += 1;
      if (!reduce && visible) raf = requestAnimationFrame(draw);
    };

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible && !reduce) {
        cancelAnimationFrame(raf);
        raf = requestAnimationFrame(draw);
      }
    });

    resize();
    draw();
    observer.observe(canvas);
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onMove);
    return () => {
      cancelAnimationFrame(raf);
      observer.disconnect();
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
    };
  }, []);

  return <canvas ref={ref} className="pointer-events-none absolute inset-0 h-full w-full" aria-hidden="true" />;
}
