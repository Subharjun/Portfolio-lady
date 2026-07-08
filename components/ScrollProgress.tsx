"use client";

import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { useEffect, useState } from "react";

/**
 * Slim wayfinding indicator for the single-scroll project pages: a thin
 * terracotta line across the top plus a percentage counter in the corner.
 */
export function ScrollProgress({ label }: { label?: string }) {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    mass: 0.4,
  });
  const pct = useTransform(scrollYProgress, (v) => Math.round(v * 100));
  const [display, setDisplay] = useState(0);

  useEffect(() => pct.on("change", (v) => setDisplay(v)), [pct]);

  return (
    <>
      <motion.div
        style={{ scaleX }}
        className="fixed inset-x-0 top-0 z-[60] h-[3px] origin-left bg-terracotta"
        aria-hidden
      />
      <div className="pointer-events-none fixed bottom-4 right-4 z-[60] flex items-center gap-2 md:bottom-6 md:right-6">
        {label && (
          <span className="hidden text-[0.62rem] uppercase tracking-[0.25em] text-ink/45 sm:inline">
            {label}
          </span>
        )}
        <span className="bg-ink px-2 py-1 font-sans text-[0.65rem] tabular-nums tracking-widest text-paper">
          {String(display).padStart(2, "0")}%
        </span>
      </div>
    </>
  );
}
