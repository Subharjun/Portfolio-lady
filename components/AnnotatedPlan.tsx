import type { Amenity } from "@/lib/projects";
import { PlanFigure } from "./PlanFigure";
import { Reveal } from "./Motion";

/**
 * Zoomable plan (clubhouse / amenity) paired with an annotated list of the
 * room labels called out on the drawing.
 */
export function AnnotatedPlan({
  imageKey,
  alt,
  caption,
  amenities,
  reverse = false,
}: {
  imageKey: string;
  alt: string;
  caption?: string;
  amenities: Amenity[];
  reverse?: boolean;
}) {
  return (
    <div
      className={`grid grid-cols-1 gap-6 px-4 md:px-8 lg:grid-cols-[1fr_20rem] lg:gap-10 ${
        reverse ? "lg:grid-cols-[20rem_1fr]" : ""
      }`}
    >
      <div className={reverse ? "lg:order-2" : ""}>
        <PlanFigure
          imageKey={imageKey}
          alt={alt}
          caption={caption}
          sizes="(max-width: 1024px) 100vw, 70vw"
        />
      </div>

      <aside className={reverse ? "lg:order-1" : ""}>
        <p className="eyebrow mb-4">Amenities</p>
        <Reveal>
          <ul className="flex flex-col">
            {amenities.map((a) => (
              <li
                key={a.name}
                className="flex items-baseline justify-between gap-4 border-b border-ink/10 py-2.5"
              >
                <span className="text-sm leading-snug text-ink/85">{a.name}</span>
                {a.detail && (
                  <span className="shrink-0 text-xs tabular-nums tracking-wide text-terracotta">
                    {a.detail}
                  </span>
                )}
              </li>
            ))}
          </ul>
        </Reveal>
      </aside>
    </div>
  );
}
