"use client";

import { createContext, useContext, useState, type CSSProperties, type ReactNode } from "react";

import { Mock, type MockKind } from "@/components/Mock";
import { Reveal } from "@/components/Reveal";

export type WorkEntry = {
  title: string;
  cat: "web" | "mobile" | "saas" | "landing";
  year: string;
  tags: string[];
  body: string;
  stats: { value: string; label: string }[];
  mock: MockKind;
  c1: string;
  c2: string;
  /** Optional inline transform on the mock (used by the last two entries). */
  mockStyle?: CSSProperties;
};

const FILTERS = [
  { key: "all", label: "All · 8" },
  { key: "web", label: "Web apps" },
  { key: "mobile", label: "Mobile" },
  { key: "saas", label: "SaaS" },
  { key: "landing", label: "Landing" },
];

type WorkFilterValue = {
  filter: string;
  setFilter: (value: string) => void;
};

const WorkFilterContext = createContext<WorkFilterValue>({
  filter: "all",
  setFilter: () => undefined,
});

/**
 * Portfolio filter bar.
 *
 * The static build toggled a `.hidden` class on `.work-item` elements with a
 * small inline script (`legacy/work.html`). React state now drives the same
 * behaviour.
 */
export function WorkFilterBar() {
  const { filter, setFilter } = useContext(WorkFilterContext);

  return (
    <Reveal className="filter-bar">
      {FILTERS.map((item) => (
        <button
          key={item.key}
          className={`filter-chip${filter === item.key ? " active" : ""}`}
          data-filter={item.key}
          onClick={() => setFilter(item.key)}
        >
          {item.label}
        </button>
      ))}
    </Reveal>
  );
}

/**
 * Wraps the page hero (which contains the filter bar) and the portfolio grid,
 * so both share the same filter state — exactly the two blocks the original
 * page rendered.
 */
export function WorkBrowser({ entries, children }: { entries: WorkEntry[]; children: ReactNode }) {
  const [filter, setFilter] = useState("all");

  return (
    <WorkFilterContext.Provider value={{ filter, setFilter }}>
      {children}

      <section className="section section--tight">
        <div className="wrap">
          <div className="work-list">
            {entries.map((entry, index) => {
              const hidden = filter !== "all" && entry.cat !== filter;
              return (
                <Reveal
                  as="article"
                  key={entry.title}
                  className={`work-item${index % 2 === 1 ? " reversed" : ""}${hidden ? " hidden" : ""}`}
                  data={{ "data-cat": entry.cat }}
                >
                  <div
                    className="work-item-visual"
                    style={{ "--c1": entry.c1, "--c2": entry.c2 } as CSSProperties}
                  >
                    <Mock kind={entry.mock} style={entry.mockStyle} />
                    <span className="work-year">{entry.year}</span>
                  </div>
                  <div className="work-item-body">
                    <div className="work-tags">
                      {entry.tags.map((tag) => (
                        <span key={tag}>{tag}</span>
                      ))}
                    </div>
                    <h3>{entry.title}</h3>
                    <p>{entry.body}</p>
                    <div className="work-stats">
                      {entry.stats.map((stat) => (
                        <div key={stat.label}>
                          <b>{stat.value}</b>
                          <span>{stat.label}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>
    </WorkFilterContext.Provider>
  );
}
