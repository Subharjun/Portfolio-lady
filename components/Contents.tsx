"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import type { Project } from "@/lib/projects";
import { img } from "@/lib/images";
import { Reveal } from "./Motion";

/**
 * The table-of-contents / index — numbered project "chapters" with circle
 * numerals and hairline rules, echoing the contents page of a printed
 * architecture monograph. Hovering a row previews its opening plate.
 */
export function Contents({ projects }: { projects: Project[] }) {
  const [active, setActive] = useState<number | null>(null);

  return (
    <div className="relative px-5 md:px-8">
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_26rem] lg:gap-12">
        {/* index list */}
        <ol className="border-t border-ink/20">
          {projects.map((project, i) => (
            <li key={project.slug}>
              <Reveal delay={(i % 3) * 0.05}>
                <Link
                  href={`/work/${project.slug}/`}
                  onMouseEnter={() => setActive(i)}
                  onMouseLeave={() => setActive(null)}
                  onFocus={() => setActive(i)}
                  onBlur={() => setActive(null)}
                  className="group grid grid-cols-[2.5rem_1fr_auto] items-center gap-4 border-b border-ink/15 py-7 md:grid-cols-[3.5rem_1fr_auto] md:gap-8 md:py-9"
                >
                  {/* circle number */}
                  <span className="flex h-9 w-9 items-center justify-center rounded-full border border-ink/25 font-display text-sm font-light tabular-nums text-ink/70 transition-colors duration-500 group-hover:border-terracotta group-hover:text-terracotta md:h-11 md:w-11 md:text-base">
                    {String(i + 1).padStart(2, "0")}
                  </span>

                  {/* title + meta */}
                  <div className="min-w-0">
                    <h3 className="mono-title text-[clamp(1.7rem,4.5vw,3.2rem)] transition-colors duration-500 group-hover:text-terracotta">
                      {project.name}
                    </h3>
                    <p className="label-sm mt-2 truncate">
                      {project.client}
                      <span className="mx-2 text-ink/25">/</span>
                      {project.typology}
                      <span className="mx-2 text-ink/25">/</span>
                      {project.location}
                    </p>
                  </div>

                  {/* mobile thumbnail + year */}
                  <div className="flex items-center gap-4">
                    <div className="relative hidden h-14 w-20 shrink-0 overflow-hidden ring-1 ring-ink/10 sm:block lg:hidden">
                      <Image
                        src={img(project.cardImageKey).thumb}
                        alt=""
                        fill
                        sizes="80px"
                        className="object-cover"
                      />
                    </div>
                    <span className="label-sm hidden shrink-0 md:block">
                      {project.year}
                    </span>
                    <span className="text-terracotta transition-transform duration-500 group-hover:translate-x-1.5">
                      →
                    </span>
                  </div>
                </Link>
              </Reveal>
            </li>
          ))}
        </ol>

        {/* sticky preview plate (desktop) */}
        <div className="hidden lg:block">
          <div className="sticky top-28">
            <div className="relative aspect-[3/4] w-full overflow-hidden plan-frame tilt-plate">
              {projects.map((project, i) => (
                <Image
                  key={project.slug}
                  src={img(project.cardImageKey).thumb}
                  alt={active === i ? project.heroAlt : ""}
                  aria-hidden={active !== i}
                  fill
                  sizes="26rem"
                  placeholder="blur"
                  blurDataURL={img(project.cardImageKey).blurDataURL}
                  className={`object-cover object-center transition-opacity duration-700 ease-editorial ${
                    (active ?? 0) === i ? "opacity-100" : "opacity-0"
                  }`}
                />
              ))}
              <span className="pointer-events-none absolute bottom-3 left-3 bg-paper/90 px-2.5 py-1 label-sm">
                Plate — {String((active ?? 0) + 1).padStart(2, "0")}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
