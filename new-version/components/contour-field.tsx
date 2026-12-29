"use client";

import { useEffect, useRef } from "react";

type Props = {
  className?: string;
  /** Line colour as "r, g, b". */
  color?: string;
  opacity?: number;
  /** Index of one contour drawn in Signal. -1 for none. */
  accentLevel?: number;
  levels?: number;
  seed?: number;
};

type Hill = { x: number; y: number; r: number; h: number; dx: number; dy: number };

function makeHills(seed: number): Hill[] {
  let s = seed;
  const rand = () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
  return Array.from({ length: 11 }, () => ({
    x: rand(),
    y: rand(),
    r: 0.09 + rand() * 0.22,
    h: (rand() > 0.3 ? 1 : -0.7) * (0.5 + rand() * 0.6),
    dx: (rand() - 0.5) * 0.012,
    dy: (rand() - 0.5) * 0.012,
  }));
}

/**
 * Height lines of an invented terrain (brand pattern "Contours"), drawn with marching squares.
 * The terrain drifts slowly; the pointer raises a small hill the lines bend around.
 * Static with reduced motion, paused when off screen.
 */
export function ContourField({ className = "", color = "197, 204, 211", opacity = 0.9, accentLevel = -1, levels = 22, seed = 7 }: Props) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const hills = makeHills(seed);
    const pointer = { x: -1, y: -1, tx: -1, ty: -1, strength: 0, target: 0 };
    let width = 0;
    let height = 0;
    let cols = 0;
    let rows = 0;
    let cell = 16;
    let field = new Float32Array(0);
    let raf = 0;
    let visible = true;
    let last = 0;
    let time = 0;

    const resize = () => {
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = Math.max(1, Math.floor(width * ratio));
      canvas.height = Math.max(1, Math.floor(height * ratio));
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      cell = width < 700 ? 14 : 16;
      cols = Math.ceil(width / cell) + 1;
      rows = Math.ceil(height / cell) + 1;
      field = new Float32Array(cols * rows);
    };

    const sample = () => {
      const aspect = width / Math.max(height, 1);
      for (let j = 0; j < rows; j += 1) {
        const v = (j * cell) / Math.max(height, 1);
        for (let i = 0; i < cols; i += 1) {
          const u = (i * cell) / Math.max(width, 1);
          let value = 0.22 * Math.sin(u * 6.3 + time * 0.21) * Math.cos(v * 5.1 - time * 0.17) + 0.08 * Math.sin((u + v) * 13 - time * 0.3);
          for (const hill of hills) {
            const hx = (hill.x + Math.sin(time * hill.dx * 9) * 0.06 - u) * aspect;
            const hy = hill.y + Math.cos(time * hill.dy * 9) * 0.06 - v;
            value += hill.h * Math.exp(-(hx * hx + hy * hy) / (hill.r * hill.r));
          }
          if (pointer.strength > 0.001) {
            const px = (pointer.x - u) * aspect;
            const py = pointer.y - v;
            value += 0.85 * pointer.strength * Math.exp(-(px * px + py * py) / 0.012);
          }
          field[j * cols + i] = value;
        }
      }
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      ctx.lineWidth = 1;
      const min = -0.9;
      const max = 1.5;
      for (let level = 0; level < levels; level += 1) {
        const iso = min + ((max - min) * (level + 0.5)) / levels;
        ctx.beginPath();
        for (let j = 0; j < rows - 1; j += 1) {
          for (let i = 0; i < cols - 1; i += 1) {
            const a = field[j * cols + i];
            const b = field[j * cols + i + 1];
            const c = field[(j + 1) * cols + i + 1];
            const d = field[(j + 1) * cols + i];
            let code = 0;
            if (a > iso) code |= 8;
            if (b > iso) code |= 4;
            if (c > iso) code |= 2;
            if (d > iso) code |= 1;
            if (code === 0 || code === 15) continue;
            const x = i * cell;
            const y = j * cell;
            const top = () => [x + cell * ((iso - a) / (b - a)), y];
            const right = () => [x + cell, y + cell * ((iso - b) / (c - b))];
            const bottom = () => [x + cell * ((iso - d) / (c - d)), y + cell];
            const left = () => [x, y + cell * ((iso - a) / (d - a))];
            const seg = (p: number[], q: number[]) => {
              ctx.moveTo(p[0], p[1]);
              ctx.lineTo(q[0], q[1]);
            };
            switch (code) {
              case 1:
              case 14:
                seg(left(), bottom());
                break;
              case 2:
              case 13:
                seg(bottom(), right());
                break;
              case 3:
              case 12:
                seg(left(), right());
                break;
              case 4:
              case 11:
                seg(top(), right());
                break;
              case 5:
                seg(left(), top());
                seg(bottom(), right());
                break;
              case 6:
              case 9:
                seg(top(), bottom());
                break;
              case 7:
              case 8:
                seg(left(), top());
                break;
              case 10:
                seg(left(), bottom());
                seg(top(), right());
                break;
            }
          }
        }
        if (level === accentLevel) {
          ctx.strokeStyle = "rgba(250, 70, 22, 0.9)";
          ctx.lineWidth = 1.25;
        } else {
          const emphasis = level % 5 === 0 ? 1 : 0.62;
          ctx.strokeStyle = `rgba(${color}, ${opacity * emphasis})`;
          ctx.lineWidth = 1;
        }
        ctx.stroke();
      }
    };

    const frame = (now: number) => {
      raf = requestAnimationFrame(frame);
      if (!visible) return;
      if (now - last < 33) return; // about 30 frames per second is plenty for slow terrain
      const delta = last ? Math.min(0.1, (now - last) / 1000) : 0.033;
      last = now;
      time += delta;
      pointer.strength += (pointer.target - pointer.strength) * 0.06;
      if (pointer.tx >= 0) {
        pointer.x = pointer.x < 0 ? pointer.tx : pointer.x + (pointer.tx - pointer.x) * 0.08;
        pointer.y = pointer.y < 0 ? pointer.ty : pointer.y + (pointer.ty - pointer.y) * 0.08;
      }
      sample();
      draw();
    };

    const onPointer = (event: PointerEvent) => {
      const box = canvas.getBoundingClientRect();
      const inside = event.clientX >= box.left && event.clientX <= box.right && event.clientY >= box.top && event.clientY <= box.bottom;
      pointer.target = inside && event.pointerType === "mouse" ? 1 : 0;
      pointer.tx = (event.clientX - box.left) / Math.max(box.width, 1);
      pointer.ty = (event.clientY - box.top) / Math.max(box.height, 1);
    };

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
    });
    const resizeObserver = new ResizeObserver(() => {
      resize();
      sample();
      draw();
    });

    resize();
    sample();
    draw();
    observer.observe(canvas);
    resizeObserver.observe(canvas);
    canvas.classList.add("is-drawn");

    if (!reduce) {
      raf = requestAnimationFrame(frame);
      window.addEventListener("pointermove", onPointer, { passive: true });
    }

    return () => {
      cancelAnimationFrame(raf);
      observer.disconnect();
      resizeObserver.disconnect();
      window.removeEventListener("pointermove", onPointer);
    };
  }, [color, opacity, accentLevel, levels, seed]);

  return <canvas ref={ref} className={`contour-field ${className}`} aria-hidden="true" />;
}
