"use client";

import { useState } from "react";

/** Category filter for the project archive. The spreads are server-rendered; this only hides and shows them. */
export function ProjectArchive({
  categories,
  items,
  children,
}: {
  categories: { name: string; count: number }[];
  items: { slug: string; category: string }[];
  children: React.ReactNode;
}) {
  const [active, setActive] = useState("Alle");
  const visible = active === "Alle" ? items.length : items.filter((item) => item.category === active).length;

  return (
    <div className="project-archive" data-filter={active}>
      <div className="project-filter-bar">
        <div className="wrap">
          <div className="chips" role="group" aria-label="Projekte nach Leistung filtern">
            <button type="button" className="chip" aria-pressed={active === "Alle"} onClick={() => setActive("Alle")}>
              Alle <span className="num">{items.length}</span>
            </button>
            {categories.map((category) => (
              <button key={category.name} type="button" className="chip" aria-pressed={active === category.name} onClick={() => setActive(category.name)}>
                {category.name} <span className="num">{category.count}</span>
              </button>
            ))}
          </div>
          <p className="sr-only" aria-live="polite">
            {visible} Projekte angezeigt
          </p>
        </div>
      </div>
      <style>{active === "Alle" ? "" : `.spread:not([data-category="${active.replace(/"/g, "")}"]){display:none}`}</style>
      {children}
    </div>
  );
}
