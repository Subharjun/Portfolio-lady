"use client";

import { PROFILE } from "@/lib/projects";
import { SectionHeading } from "./SectionHeading";
import { Reveal } from "./Motion";

/**
 * A clear, modern résumé built from the CV: summary, experience timeline,
 * skills, languages, education and interests — legible and well-structured.
 */
export function ResumeSection() {
  return (
    <section
      id="about"
      className="scroll-mt-24 border-t border-ink/12 py-20 md:py-32"
    >
      <SectionHeading label="Profile — Résumé" number="—" className="mb-12" />

      {/* Downloads — résumé and the full print monograph */}
      <div className="mb-10 flex flex-wrap gap-3 px-5 md:px-8">
        <a
          href="/masuma-khatun-resume.pdf"
          download="Masuma Khatun Resume.pdf"
          className="inline-flex items-center gap-2.5 border border-ink/30 bg-transparent px-5 py-2.5 text-sm font-medium text-ink/80 transition-colors hover:border-ink hover:text-ink"
        >
          <DownloadGlyph />
          Download Résumé
        </a>
        <a
          href="/masuma-khatun-portfolio.pdf"
          download="Masuma Khatun Portfolio.pdf"
          className="inline-flex items-center gap-2.5 border border-terracotta bg-terracotta px-5 py-2.5 text-sm font-medium text-paper transition-colors hover:border-terracotta-dark hover:bg-terracotta-dark"
        >
          <DownloadGlyph />
          Download Portfolio
          <span className="text-paper/70">— PDF, 42pp</span>
        </a>
      </div>

      {/* summary statement */}
      <div className="px-5 md:px-8">
        <Reveal>
          <p className="max-w-4xl mono-title text-2xl leading-[1.35] text-ink md:text-[2.4rem] md:leading-[1.3]">
            {PROFILE.summary}
          </p>
        </Reveal>
      </div>

      <div className="mt-16 grid grid-cols-1 gap-14 px-5 md:px-8 lg:grid-cols-[1.5fr_1fr] lg:gap-16">
        {/* Experience timeline */}
        <div>
          <h3 className="label mb-8 !text-[0.78rem] text-ink/70">Work History</h3>
          <div className="flex flex-col gap-10">
            {PROFILE.experience.map((job) => (
              <Reveal key={job.org}>
                <article className="relative border-l-2 border-ink/15 pl-6">
                  <span className="absolute -left-[7px] top-1.5 h-3 w-3 rounded-full bg-terracotta" />
                  <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                    <h4 className="font-display text-xl font-medium text-ink md:text-2xl">
                      {job.role}
                    </h4>
                    <span className="text-[0.72rem] font-medium uppercase tracking-[0.14em] text-ink/55">
                      {job.period}
                    </span>
                  </div>
                  <p className="mt-1 text-sm italic text-terracotta-dark md:text-base">
                    {job.org}
                  </p>
                  <ul className="mt-4 flex flex-col gap-2.5">
                    {job.points.map((pt, i) => (
                      <li
                        key={i}
                        className="flex gap-3 text-sm leading-relaxed text-ink/75 md:text-[0.95rem]"
                      >
                        <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-ink/40" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            ))}
          </div>
        </div>

        {/* Sidebar: skills / languages / education / interests */}
        <Reveal delay={0.1} className="flex flex-col gap-12">
          <div>
            <h3 className="label mb-6 !text-[0.78rem] text-ink/70">Software Skills</h3>
            <ul className="flex flex-col gap-4">
              {PROFILE.skills.map((s) => (
                <li key={s.name}>
                  <div className="mb-1.5 flex items-baseline justify-between">
                    <span className="text-sm font-medium text-ink/90">{s.name}</span>
                    <span className="text-[0.68rem] tabular-nums text-ink/45">
                      {s.level}%
                    </span>
                  </div>
                  <div className="h-1.5 w-full overflow-hidden rounded-full bg-ink/10">
                    <span
                      className="block h-full rounded-full bg-terracotta"
                      style={{ width: `${s.level}%` }}
                    />
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="label mb-6 !text-[0.78rem] text-ink/70">Languages</h3>
            <ul className="flex flex-col gap-2.5">
              {PROFILE.languages.map((l) => (
                <li
                  key={l.name}
                  className="flex items-baseline justify-between border-b border-ink/10 pb-2.5"
                >
                  <span className="text-sm font-medium text-ink/90">{l.name}</span>
                  <span className="text-xs uppercase tracking-[0.12em] text-ink/55">
                    {l.level}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="label mb-6 !text-[0.78rem] text-ink/70">Education</h3>
            {PROFILE.education.map((e) => (
              <div key={e.title}>
                <div className="flex flex-wrap items-baseline justify-between gap-x-3">
                  <h4 className="font-display text-lg font-medium text-ink">
                    {e.title}
                  </h4>
                  <span className="text-[0.72rem] font-medium uppercase tracking-[0.12em] text-ink/55">
                    {e.years}
                  </span>
                </div>
                <p className="mt-1 text-sm text-ink/70">{e.org}</p>
                <p className="text-xs text-ink/50">{e.meta}</p>
              </div>
            ))}
          </div>

          <div>
            <h3 className="label mb-6 !text-[0.78rem] text-ink/70">Interests</h3>
            <ul className="flex flex-wrap gap-2">
              {PROFILE.hobbies.map((h) => (
                <li
                  key={h}
                  className="border border-ink/20 px-3 py-1.5 text-xs text-ink/75"
                >
                  {h}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/** Down-arrow-to-tray glyph shared by the résumé and portfolio download links. */
function DownloadGlyph() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 20 20"
      fill="currentColor"
      className="h-4 w-4 shrink-0"
      aria-hidden="true"
    >
      <path
        fillRule="evenodd"
        d="M10 3a1 1 0 011 1v7.586l2.293-2.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 111.414-1.414L9 11.586V4a1 1 0 011-1zM3 16a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z"
        clipRule="evenodd"
      />
    </svg>
  );
}
