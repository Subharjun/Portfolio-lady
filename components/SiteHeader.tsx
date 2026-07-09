"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { PROFILE } from "@/lib/projects";

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-paper/90 backdrop-blur-md border-b border-ink/10 shadow-[0_1px_0_rgba(193,90,50,0.55)]"
          : "bg-transparent"
      }`}
    >
      <div className="flex items-center justify-between px-5 py-3.5 md:px-8">
        <Link href="/" className="flex items-baseline gap-2.5">
          <span className="font-display text-lg font-medium tracking-tight text-ink">
            {PROFILE.name}
          </span>
          <span className="hidden text-[0.62rem] uppercase tracking-[0.22em] text-ink/45 sm:inline">
            {PROFILE.role}
          </span>
        </Link>
        <nav className="flex items-center gap-5 text-[0.72rem] uppercase tracking-[0.18em] md:gap-8">
          <Link href="/#work" className="text-ink/75 transition-colors hover:text-terracotta">
            Work
          </Link>
          <Link href="/#about" className="text-ink/75 transition-colors hover:text-terracotta">
            Résumé
          </Link>
          <Link
            href="/#contact"
            className="border border-ink/25 px-3 py-1.5 text-ink/80 transition-colors hover:border-terracotta hover:bg-terracotta hover:text-paper"
          >
            Contact
          </Link>
        </nav>
      </div>
    </header>
  );
}
