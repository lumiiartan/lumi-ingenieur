"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

const SELECTOR = "[data-reveal]:not(.is-in), [data-count]:not(.is-counted)";

/**
 * One observer for the whole page: reveals [data-reveal] elements and counts up [data-count]
 * numbers as they enter the viewport. Also picks up nodes that client components render later.
 * Without JavaScript, or with reduced motion, everything is simply visible.
 */
export function MotionObserver() {
  const pathname = usePathname();

  useEffect(() => {
    const root = document.documentElement;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reduce || !("IntersectionObserver" in window)) {
      const showAll = () => document.querySelectorAll<HTMLElement>(SELECTOR).forEach((node) => node.classList.add("is-in", "is-counted"));
      showAll();
      const mutations = new MutationObserver(showAll);
      mutations.observe(document.body, { childList: true, subtree: true });
      return () => mutations.disconnect();
    }

    root.classList.add("motion");

    const count = (node: HTMLElement) => {
      node.classList.add("is-counted");
      const target = Number(node.dataset.count);
      const suffix = node.dataset.suffix ?? "";
      if (!Number.isFinite(target)) return;
      const duration = 1400;
      const start = performance.now();
      const step = (now: number) => {
        const progress = Math.min(1, (now - start) / duration);
        const eased = 1 - Math.pow(1 - progress, 4);
        node.textContent = `${Math.round(target * eased)}${suffix}`;
        if (progress < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    };

    const observed = new WeakSet<Element>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const node = entry.target as HTMLElement;
          if (node.dataset.count !== undefined && !node.classList.contains("is-counted")) count(node);
          node.classList.add("is-in");
          observer.unobserve(node);
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" },
    );

    const scan = () => {
      document.querySelectorAll<HTMLElement>(SELECTOR).forEach((node) => {
        if (observed.has(node)) return;
        observed.add(node);
        observer.observe(node);
      });
    };

    scan();
    let queued = 0;
    const mutations = new MutationObserver(() => {
      if (queued) return;
      queued = requestAnimationFrame(() => {
        queued = 0;
        scan();
      });
    });
    mutations.observe(document.body, { childList: true, subtree: true });

    return () => {
      cancelAnimationFrame(queued);
      mutations.disconnect();
      observer.disconnect();
    };
  }, [pathname]);

  return null;
}
