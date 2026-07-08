import { PROFILE, projects } from "@/lib/projects";
import { Hero } from "@/components/Hero";
import { Contents } from "@/components/Contents";
import { SectionHeading } from "@/components/SectionHeading";
import { ResumeSection } from "@/components/ResumeSection";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";
import { LightboxProvider } from "@/components/Lightbox";

export default function HomePage() {
  return (
    <LightboxProvider>
      <Hero />

      {/* ── Contents / Selected Work ──────────────────────────────── */}
      <section id="work" className="scroll-mt-20 py-20 md:py-32">
        <SectionHeading
          label="Selected Work"
          note={`Master plans, clubhouses and floor plans prepared as ${PROFILE.role} at ${PROFILE.currentFirm} — read through the drawings themselves. Every project is credited to the firm of record.`}
          className="mb-14 md:mb-20"
        />
        <Contents projects={projects} />
      </section>

      <ResumeSection />
      <ContactSection />
      <Footer />
    </LightboxProvider>
  );
}
