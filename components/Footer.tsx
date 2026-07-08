import Link from "next/link";
import { PROFILE } from "@/lib/projects";

export function Footer() {
  const year = 2026;
  return (
    <footer className="border-t border-ink/12 bg-ink text-paper">
      <div className="flex flex-col gap-8 px-5 py-12 md:flex-row md:items-end md:justify-between md:px-8 md:py-16">
        <div>
          <p className="mono-title text-4xl md:text-6xl">{PROFILE.name}</p>
          <p className="mt-3 text-sm uppercase tracking-[0.18em] text-paper/60">
            {PROFILE.role} · {PROFILE.location}
          </p>
          <p className="mt-4 max-w-md text-sm leading-relaxed text-paper/60">
            {PROFILE.tagline}
          </p>
        </div>
        <nav className="flex flex-col gap-2 text-sm text-paper/75">
          <Link href="/#work" className="transition-colors hover:text-terracotta">
            Selected Work
          </Link>
          <Link href="/#about" className="transition-colors hover:text-terracotta">
            Résumé
          </Link>
          <Link href="/#contact" className="transition-colors hover:text-terracotta">
            Contact
          </Link>
          <a
            href={`mailto:${PROFILE.email}`}
            className="transition-colors hover:text-terracotta"
          >
            {PROFILE.email}
          </a>
          <a
            href={`tel:${PROFILE.phone.replace(/\s/g, "")}`}
            className="transition-colors hover:text-terracotta"
          >
            {PROFILE.phone}
          </a>
          <a
            href={PROFILE.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-terracotta"
          >
            LinkedIn ↗
          </a>
        </nav>
      </div>
      <div className="flex flex-col gap-2 border-t border-paper/10 px-5 py-5 text-[0.68rem] uppercase tracking-[0.16em] text-paper/45 md:flex-row md:items-center md:justify-between md:px-8">
        <span>
          © {year} {PROFILE.name}. Portfolio of selected architectural work.
        </span>
        <span>
          Projects credited to {PROFILE.currentFirm} · drawings © the firm.
        </span>
      </div>
    </footer>
  );
}
