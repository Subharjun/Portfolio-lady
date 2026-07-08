"use client";

import { useState } from "react";
import type { LegendItem } from "@/lib/projects";
import { PlanFigure } from "./PlanFigure";

/**
 * Master-plan drawing paired with an interactive numbered legend. Hovering or
 * focusing a legend entry highlights its number chip — the drawing itself
 * carries the printed numbers, and opens full-screen to read them.
 */
export function LegendPlan({
  imageKey,
  alt,
  caption,
  legend,
  priority = false,
}: {
  imageKey: string;
  alt: string;
  caption?: string;
  legend?: LegendItem[];
  priority?: boolean;
}) {
  const [active, setActive] = useState<number | null>(null);

  return (
    <div className="grid grid-cols-1 gap-6 px-4 md:px-8 lg:grid-cols-[1fr_20rem] lg:gap-10">
      <PlanFigure
        imageKey={imageKey}
        alt={alt}
        caption={caption}
        priority={priority}
        sizes="(max-width: 1024px) 100vw, 70vw"
      />

      {legend && legend.length > 0 && (
        <aside className="lg:pt-2">
          <p className="eyebrow mb-4">Legend</p>
          <ul className="flex flex-col">
            {legend.map((item) => {
              const on = active === item.n;
              return (
                <li key={item.n}>
                  <button
                    type="button"
                    onMouseEnter={() => setActive(item.n)}
                    onMouseLeave={() => setActive(null)}
                    onFocus={() => setActive(item.n)}
                    onBlur={() => setActive(null)}
                    className="flex w-full items-baseline gap-3 border-b border-ink/10 py-2.5 text-left transition-colors"
                  >
                    <span
                      className={`flex h-6 w-6 shrink-0 items-center justify-center border text-[0.7rem] font-medium tabular-nums transition-all duration-300 ${
                        on
                          ? "border-terracotta bg-terracotta text-paper"
                          : "border-ink/25 text-ink/60"
                      }`}
                    >
                      {item.n}
                    </span>
                    <span
                      className={`text-sm leading-snug transition-colors ${
                        on ? "text-ink" : "text-ink/70"
                      }`}
                    >
                      {item.label}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
          <p className="mt-4 text-xs leading-relaxed text-ink/45">
            Open the drawing full-screen to read every printed callout.
          </p>
        </aside>
      )}
    </div>
  );
}
