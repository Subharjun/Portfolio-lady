"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { PROFILE } from "@/lib/projects";
import { img } from "@/lib/images";
import { RevealText } from "./Motion";

/**
 * Cover: an airy paper spread with a faint master-plan line motif and the
 * architect's name in delicate light display type — a portfolio title page.
 */
export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "12%"]);
  const bg = img("ranchi-smart-city/overall-block-layout-plan");

  return (
    <section
      ref={ref}
      className="relative flex h-[100svh] min-h-[600px] w-full flex-col items-center justify-center overflow-hidden bg-paper"
    >
      {/* faint drawing motif */}
      <motion.div
        style={{ y }}
        className="pointer-events-none absolute inset-0 flex items-center justify-center"
        aria-hidden
      >
        <div className="relative h-[52%] w-[92%] opacity-[0.09] md:h-[46%] md:w-[70%]">
          <Image
            src={bg.thumb}
            alt=""
            fill
            priority
            sizes="90vw"
            className="object-contain mix-blend-multiply"
          />
        </div>
      </motion.div>

      {/* corner marks */}
      <span className="label-sm absolute left-5 top-24 hidden md:block">
        {PROFILE.location}
      </span>
      <span className="label-sm absolute right-5 top-24 hidden md:block">
        Architecture Portfolio
      </span>

      <div className="relative z-10 flex flex-col items-center px-5 text-center">
        <RevealText immediate className="label mb-8 !text-ink/65">
          {PROFILE.role} · Architecture &amp; Documentation
        </RevealText>

        <h1 className="mono-cover text-[clamp(3rem,12vw,10.5rem)] text-ink">
          <RevealText immediate>{PROFILE.firstName}</RevealText>
          <RevealText immediate delay={0.08} className="italic text-ink/75 mono-serif">
            {PROFILE.lastName}
          </RevealText>
        </h1>

        <div className="mt-9 h-px w-16 bg-ink/40" />

        <div className="mt-8 max-w-xl">
          <RevealText
            immediate
            className="text-base leading-relaxed text-ink/70 md:text-lg"
            delay={0.15}
          >
            {PROFILE.tagline}
          </RevealText>
        </div>
      </div>

      {/* scroll cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
        className="absolute bottom-7 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-3 text-ink/55"
      >
        <span className="label-sm">Selected Work</span>
        <motion.span
          animate={{ scaleY: [0.4, 1, 0.4] }}
          transition={{ duration: 1.9, repeat: Infinity, ease: "easeInOut" }}
          className="block h-9 w-px origin-top bg-ink/45"
        />
      </motion.div>
    </section>
  );
}
