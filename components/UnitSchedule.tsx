import type { Unit } from "@/lib/projects";
import { Reveal } from "./Motion";

/**
 * Unit schedule — translates the flat labels printed on the drawing
 * (Flat-A 3B-2T, etc.) into a readable spec sheet.
 */
export function UnitSchedule({
  units,
  totalArea,
}: {
  units: Unit[];
  totalArea?: string;
}) {
  return (
    <Reveal className="px-4 md:px-8">
      <div className="border-t border-ink/15">
        {/* header row */}
        <div className="hidden grid-cols-[1fr_1fr_1fr] gap-4 border-b border-ink/15 py-3 md:grid">
          <span className="eyebrow">Unit</span>
          <span className="eyebrow">Configuration</span>
          <span className="eyebrow text-right">Carpet / Area</span>
        </div>

        <ul>
          {units.map((u) => (
            <li
              key={u.flat + u.type}
              className="grid grid-cols-2 items-baseline gap-x-4 gap-y-1 border-b border-ink/10 py-4 md:grid-cols-[1fr_1fr_1fr]"
            >
              <span className="font-display text-xl font-semibold tracking-tight md:text-2xl">
                {u.flat}
              </span>
              <span className="text-sm uppercase tracking-[0.14em] text-ink/60 md:text-base">
                {u.type}
              </span>
              <span className="col-span-2 spec-value text-ink/90 md:col-span-1 md:text-right">
                {u.area}
              </span>
            </li>
          ))}
        </ul>

        {totalArea && (
          <p className="pt-4 text-sm text-ink/55">{totalArea}</p>
        )}
      </div>
    </Reveal>
  );
}
