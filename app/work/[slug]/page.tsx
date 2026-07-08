import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  getAdjacentProjects,
  getProject,
  projects,
} from "@/lib/projects";
import { LightboxProvider } from "@/components/Lightbox";
import { ScrollProgress } from "@/components/ScrollProgress";
import { ProjectOpening } from "@/components/ProjectOpening";
import { SectionHeading } from "@/components/SectionHeading";
import { LegendPlan } from "@/components/LegendPlan";
import { VariantComparator } from "@/components/VariantComparator";
import { PlanFigure } from "@/components/PlanFigure";
import { UnitSchedule } from "@/components/UnitSchedule";
import { AnnotatedPlan } from "@/components/AnnotatedPlan";
import { NextProject } from "@/components/NextProject";
import { Footer } from "@/components/Footer";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Metadata {
  const project = getProject(params.slug);
  if (!project) return {};
  return {
    title: project.name,
    description: `${project.name} — ${project.typology}, ${project.location}. ${project.positioning}`,
  };
}

const SECTION = "py-20 md:py-28 border-t border-ink/12";

export default function ProjectPage({
  params,
}: {
  params: { slug: string };
}) {
  const project = getProject(params.slug);
  if (!project) notFound();
  const { next } = getAdjacentProjects(project.slug);

  // number the section markers in order of appearance
  let n = 0;
  const num = () => String(++n).padStart(2, "0");

  return (
    <>
      <ScrollProgress label={project.name} />
      <LightboxProvider>
        <ProjectOpening project={project} />

        {/* ── Master Plan ─────────────────────────────────────── */}
        <section className={`${SECTION} mt-4`}>
          <SectionHeading label="Master Plan" number={num()} className="mb-10 md:mb-14" />
          <LegendPlan
            imageKey={project.masterPlan.imageKey}
            alt={project.masterPlan.alt}
            caption={project.masterPlan.caption}
            legend={project.masterPlan.legend}
          />
        </section>

        {/* ── Design Options ──────────────────────────────────── */}
        {project.variants && project.variants.length > 0 && (
          <section className={SECTION}>
            <SectionHeading
              label="Design Options"
              number={num()}
              align="right"
              note="The same site studied as two schemes. Drag the divider to read one against the other."
              className="mb-10 md:mb-14"
            />
            <VariantComparator variants={project.variants} />
          </section>
        )}

        {/* ── Access & Circulation ────────────────────────────── */}
        {project.circulation && (
          <section className={SECTION}>
            <SectionHeading
              label="Access & Circulation"
              number={num()}
              className="mb-10 md:mb-14"
            />
            <div className="px-4 md:px-8">
              <PlanFigure
                imageKey={project.circulation.imageKey}
                alt={project.circulation.alt}
                caption={project.circulation.caption}
              />
            </div>
          </section>
        )}

        {/* ── Typical Floor + Unit Schedule ───────────────────── */}
        {project.typicalFloor && (
          <section className={SECTION}>
            <SectionHeading label="Typical Floor" number={num()} className="mb-10 md:mb-14" />
            <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1.5fr_1fr] lg:gap-8">
              <PlanFigure
                imageKey={project.typicalFloor.imageKey}
                alt={project.typicalFloor.alt}
                caption={project.typicalFloor.caption}
                sizes="(max-width: 1024px) 100vw, 60vw"
              />
              <div className="lg:pt-2">
                {project.typicalFloor.eyebrow && (
                  <p className="mb-6 px-4 mono-title text-2xl text-ink/80 md:px-8">
                    {project.typicalFloor.eyebrow}
                  </p>
                )}
                <UnitSchedule
                  units={project.typicalFloor.units}
                  totalArea={project.typicalFloor.totalArea}
                />
              </div>
            </div>
          </section>
        )}

        {/* ── Amenities / Clubhouse ───────────────────────────── */}
        {project.clubhouse && (
          <section className={SECTION}>
            <SectionHeading
              label="Amenities"
              number={num()}
              align="right"
              className="mb-10 md:mb-14"
            />
            <AnnotatedPlan
              imageKey={project.clubhouse.imageKey}
              alt={project.clubhouse.alt}
              caption={project.clubhouse.caption}
              amenities={project.clubhouse.amenities}
              reverse
            />
          </section>
        )}

        {/* ── The full plate set (every sheet in this project) ─── */}
        {project.gallery && project.gallery.length > 0 && (
          <section className={SECTION}>
            <SectionHeading
              label="Drawing Set — Plates"
              number={num()}
              note="The complete sheet set for this project."
              className="mb-10 md:mb-14"
            />
            <div className="grid grid-cols-1 gap-x-8 gap-y-12 px-4 md:grid-cols-2 md:px-8">
              {project.gallery.map((fig) => (
                <PlanFigure
                  key={fig.imageKey}
                  imageKey={fig.imageKey}
                  alt={fig.alt}
                  caption={fig.caption}
                  sizes="(max-width: 768px) 100vw, 45vw"
                />
              ))}
            </div>
          </section>
        )}

        <NextProject project={next} />
        <Footer />
      </LightboxProvider>
    </>
  );
}
