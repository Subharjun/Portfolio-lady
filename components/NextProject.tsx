"use client";

import Image from "next/image";
import Link from "next/link";
import { projects, type Project } from "@/lib/projects";
import { img } from "@/lib/images";
import { RevealText } from "./Motion";

/** The single persistent "next project" prompt closing each chapter. */
export function NextProject({ project }: { project: Project }) {
  const bg = img(project.cardImageKey);
  const chapter = String(
    projects.findIndex((p) => p.slug === project.slug) + 1
  ).padStart(2, "0");

  return (
    <Link
      href={`/work/${project.slug}/`}
      className="group block border-t border-ink/15 bg-paper px-5 py-16 md:px-8 md:py-24"
    >
      <div className="flex items-baseline justify-between border-b border-ink/15 pb-4">
        <span className="label">Next — Chapter {chapter}</span>
        <span className="label hidden sm:block">{project.typology}</span>
      </div>

      <div className="mt-8 grid grid-cols-1 items-center gap-8 md:grid-cols-[1fr_auto] md:gap-12">
        <div>
          <h2 className="mono-title text-[clamp(2.6rem,9vw,7rem)] transition-colors duration-500 group-hover:text-terracotta">
            <RevealText>{project.name}</RevealText>
          </h2>
          <p className="label-sm mt-4 flex items-center gap-3">
            {project.location}
            <span className="text-terracotta transition-transform duration-500 group-hover:translate-x-2">
              →
            </span>
          </p>
        </div>

        <div className="relative h-40 w-full overflow-hidden plan-frame tilt-plate md:h-52 md:w-80">
          <Image
            src={bg.thumb}
            alt=""
            aria-hidden
            fill
            sizes="(max-width: 768px) 100vw, 20rem"
            placeholder="blur"
            blurDataURL={bg.blurDataURL}
            className="object-cover object-center transition-transform duration-[1.2s] ease-editorial group-hover:scale-105"
          />
        </div>
      </div>
    </Link>
  );
}
