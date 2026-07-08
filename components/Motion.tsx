"use client";

import { motion, useInView, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState, type ReactNode } from "react";

const EASE = [0.16, 1, 0.3, 1] as const;

/**
 * Scroll-reveal trigger for below-the-fold content. A mount failsafe guarantees
 * content is never left hidden if the IntersectionObserver never fires.
 */
function useScrollShow(ref: React.RefObject<Element>) {
  const inView = useInView(ref, { once: true, amount: 0.12 });
  const [fallback, setFallback] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setFallback(true), 900);
    return () => clearTimeout(t);
  }, []);
  return inView || fallback;
}

function useMounted() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  return mounted;
}

/**
 * Headline reveal. `immediate` (above the fold) uses a pure-CSS entrance that is
 * always visible; otherwise content renders visibly on the server and gains a
 * clipped mask-up reveal after mount when scrolled into view.
 */
export function RevealText({
  children,
  as: Tag = "span",
  className = "",
  delay = 0,
  immediate = false,
}: {
  children: ReactNode;
  as?: "span" | "div" | "h1" | "h2" | "h3";
  className?: string;
  delay?: number;
  immediate?: boolean;
}) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLSpanElement>(null);
  const mounted = useMounted();
  const show = useScrollShow(ref);
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const MotionTag = motion[Tag] as any;

  // Above the fold: guaranteed-visible CSS entrance, no JS/observer needed.
  if (immediate) {
    return (
      <span className={`block overflow-hidden ${className}`}>
        <span
          className={reduce ? "block" : "block rise-in"}
          style={reduce ? undefined : { animationDelay: `${delay}s` }}
        >
          {children}
        </span>
      </span>
    );
  }

  // Before hydration: render visible so content is never blank in SSR/no-JS.
  if (!mounted) {
    return (
      <span className={`block overflow-hidden ${className}`}>
        <span className="block">{children}</span>
      </span>
    );
  }

  return (
    <span ref={ref} className={`block overflow-hidden ${className}`}>
      <MotionTag
        initial={reduce ? { opacity: 0 } : { y: "110%" }}
        animate={show ? (reduce ? { opacity: 1 } : { y: "0%" }) : undefined}
        transition={{ duration: 0.85, ease: EASE, delay }}
        className="block will-change-transform"
      >
        {children}
      </MotionTag>
    </span>
  );
}

/** Understated fade + rise for drawings and body blocks. */
export function Reveal({
  children,
  className = "",
  delay = 0,
  y = 26,
  scale = false,
  immediate = false,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  scale?: boolean;
  immediate?: boolean;
}) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const mounted = useMounted();
  const show = useScrollShow(ref);

  if (immediate) {
    return (
      <div
        className={`${reduce ? "" : "rise-in"} ${className}`}
        style={reduce ? undefined : { animationDelay: `${delay}s` }}
      >
        {children}
      </div>
    );
  }

  if (!mounted) {
    return <div className={className}>{children}</div>;
  }

  const hidden = reduce
    ? { opacity: 0 }
    : { opacity: 0, y, scale: scale ? 0.985 : 1 };
  const visible = { opacity: 1, y: 0, scale: 1 };

  return (
    <motion.div
      ref={ref}
      initial={hidden}
      animate={show ? visible : hidden}
      transition={{ duration: 0.85, ease: EASE, delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function FadeIn({
  children,
  className = "",
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const mounted = useMounted();
  const show = useScrollShow(ref);
  if (!mounted) return <div className={className}>{children}</div>;
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0 }}
      animate={show ? { opacity: 1 } : { opacity: 0 }}
      transition={{ duration: 0.9, ease: EASE, delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
