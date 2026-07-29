"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { projects, PROFILE, type Project } from "@/lib/projects";
import { img } from "@/lib/images";
import { RevealText, Reveal } from "./Motion";

/**
 * Chapter opener in the monograph register: a faint chapter numeral, the
 * project title in delicate light type, a quiet description and stat block on
 * the left, and the opening master-plan plate on the right.
 */
export function ProjectOpening({ project }: { project: Project }) {
  const ref = useRef<HTMLElement>(null);
  const asset = img(project.heroImageKey);
  const chapter = String(projects.findIndex((p) => p.slug === project.slug) + 1).padStart(2, "0");

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "10%"]);

  return (
    <section ref={ref} className="relative overflow-hidden px-5 pt-28 md:px-8 md:pt-36">
      {/* chapter marker */}
      <div className="flex items-baseline justify-between border-b border-ink/15 pb-4">
        <span className="label">Chapter {chapter}</span>
        <span className="label">{project.typology}</span>
      </div>

      <div className="relative mt-8 grid grid-cols-1 gap-10 lg:mt-14 lg:grid-cols-[1fr_1.15fr] lg:gap-16">
        {/* left: title + text + stats */}
        <div className="relative">
          <span
            className="ghost-num pointer-events-none absolute -top-10 -left-1 -z-0 text-[clamp(7rem,18vw,16rem)]"
            aria-hidden
          >
            {chapter}
          </span>

          <h1 className="relative z-10 mono-title text-[clamp(2.8rem,8vw,6.5rem)]">
            {project.name.split(" ").map((word, i) => (
              <RevealText key={word + i} immediate delay={i * 0.06}>
                {word}
              </RevealText>
            ))}
          </h1>

          <Reveal immediate delay={0.15} className="relative z-10 mt-8 max-w-md">
            <p className="text-base leading-relaxed text-ink/65 md:text-lg">
              {project.positioning}
            </p>
          </Reveal>

          <Reveal immediate delay={0.2} className="relative z-10 mt-8">
            <dl className="flex flex-wrap gap-x-10 gap-y-4 border-t border-ink/15 pt-6">
              <MetaItem label="Client" value={project.client} />
              <MetaItem label="Project Type" value={project.segment} />
              <MetaItem label="Location" value={project.location} />
              <MetaItem label="Year" value={project.year} />
              <MetaItem label="Practice" value={project.architect} />
              <MetaItem label="My Role" value={PROFILE.role} />
            </dl>
            <p className="mt-4 text-xs leading-relaxed text-ink/50">
              Sanction &amp; working drawings, 3D and OBPAS documentation
              prepared by {PROFILE.name} at {project.architect}.
            </p>
          </Reveal>
        </div>

        {/* right: opening plate */}
        <Reveal immediate delay={0.1} scale>
          <motion.figure style={{ y }} className="relative">
            <div className="relative aspect-[4/5] w-full overflow-hidden plan-frame tilt-plate md:aspect-[4/4.4]">
              <Image
                src={asset.src}
                alt={project.heroAlt}
                fill
                priority
                placeholder="blur"
                blurDataURL={asset.blurDataURL}
                sizes="(max-width: 1024px) 100vw, 55vw"
                className="object-cover object-[40%_35%]"
              />
            </div>
            <figcaption className="mt-3 label-sm">
              Fig. {chapter}.0 — Master layout
            </figcaption>
          </motion.figure>
        </Reveal>
      </div>

      {/* key stats strip */}
      <Reveal delay={0.1}>
        <dl className="mt-12 grid grid-cols-2 gap-x-6 gap-y-6 border-t border-ink/15 pt-8 sm:grid-cols-4 md:mt-16">
          {project.stats.map((s) => (
            <div key={s.label}>
              <dt className="label-sm leading-tight">{s.label}</dt>
              <dd className="mono-title mt-2 text-lg md:text-xl">{s.value}</dd>
            </div>
          ))}
        </dl>
      </Reveal>
    </section>
  );
}

function MetaItem({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="label-sm">{label}</dt>
      <dd className="mt-1.5 text-sm text-ink/85">{value}</dd>
    </div>
  );
}
