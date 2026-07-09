"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { img } from "@/lib/images";
import { useLightbox } from "./Lightbox";

interface FlipbookPage {
  imageKey: string;
  alt: string;
  caption?: string;
}

/**
 * A dark "drafting table" stage holding an open-book spread of drawing
 * plates, tilted in 3D like a sheet laid out and photographed at an angle.
 * Page-turn arrows move through the set two sheets at a time; the expand
 * glyph hands off to the existing pan-zoom Lightbox for close reading.
 */
export function FlipbookViewer({
  title,
  pages,
}: {
  title: string;
  pages: FlipbookPage[];
}) {
  const spreads = useMemo(() => {
    const out: [FlipbookPage, FlipbookPage | null][] = [];
    for (let i = 0; i < pages.length; i += 2) {
      out.push([pages[i], pages[i + 1] ?? null]);
    }
    return out;
  }, [pages]);

  const [index, setIndex] = useState(0);
  const { open } = useLightbox();

  if (spreads.length === 0) return null;

  const spread = spreads[index];
  const canPrev = index > 0;
  const canNext = index < spreads.length - 1;
  const goto = (next: number) =>
    setIndex(Math.min(Math.max(next, 0), spreads.length - 1));

  const expand = (page: FlipbookPage | null) => {
    if (!page) return;
    open({ asset: img(page.imageKey), alt: page.alt, caption: page.caption });
  };

  return (
    <div className="edge relative overflow-hidden bg-[#c9cacb] py-20 md:py-28">
      {/* soft vignette for depth on the matte grey stage */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(120% 90% at 50% 40%, rgba(255,255,255,0.35), rgba(0,0,0,0.08) 100%)",
        }}
      />

      {/* sheet-count pill */}
      <div className="relative z-10 mb-14 flex justify-center md:mb-20">
        <span className="inline-flex items-center gap-2.5 rounded-full bg-paper px-4 py-2 text-[0.64rem] font-medium uppercase tracking-[0.22em] text-ink shadow-[0_10px_30px_rgba(0,0,0,0.4)]">
          {title} · {pages.length} {pages.length === 1 ? "sheet" : "sheets"}
        </span>
      </div>

      {/* stage */}
      <div className="relative z-10 mx-auto flex max-w-5xl items-center justify-center gap-3 px-4 md:gap-8 md:px-8">
        <NavButton direction="prev" onClick={() => goto(index - 1)} disabled={!canPrev} />

        <div className="relative w-full max-w-3xl" style={{ transformStyle: "preserve-3d" }}>
          {/* ground shadow — stays flat while the book tilts */}
          <div
            aria-hidden
            className="absolute bottom-[-16px] left-1/2 h-16 w-[82%] -translate-x-1/2 rounded-[100%] bg-black/55 blur-2xl"
          />

          <div
            className="relative flex w-full"
            style={{
              transform: "perspective(2400px) rotateX(9deg)",
              transformOrigin: "bottom center",
              transformStyle: "preserve-3d",
            }}
          >
            <Page page={spread[0]} side="left" onExpand={expand} />
            <div
              aria-hidden
              className="relative z-10 w-px shrink-0 bg-gradient-to-b from-black/0 via-black/30 to-black/0 md:w-[3px]"
            />
            <Page page={spread[1]} side="right" onExpand={expand} />
          </div>
        </div>

        <NavButton direction="next" onClick={() => goto(index + 1)} disabled={!canNext} />
      </div>

      <p className="relative z-10 mt-10 text-center text-[0.64rem] uppercase tracking-[0.28em] text-ink/50">
        Spread {String(index + 1).padStart(2, "0")} / {String(spreads.length).padStart(2, "0")}
      </p>
    </div>
  );
}

function Page({
  page,
  side,
  onExpand,
}: {
  page: FlipbookPage | null;
  side: "left" | "right";
  onExpand: (page: FlipbookPage | null) => void;
}) {
  if (!page) {
    return <div className="aspect-[4/5.1] flex-1 bg-[#c0c1c2]" aria-hidden />;
  }
  const asset = img(page.imageKey);
  return (
    <button
      type="button"
      onClick={() => onExpand(page)}
      className={`group plan-frame relative aspect-[4/5.1] flex-1 cursor-zoom-in overflow-hidden bg-white ${
        side === "left" ? "rounded-l-sm" : "rounded-r-sm"
      }`}
      aria-label={`Open drawing full screen: ${page.alt}`}
    >
      <Image
        src={asset.src}
        alt={page.alt}
        fill
        sizes="(max-width: 768px) 50vw, 32vw"
        className="object-contain p-3 transition-transform duration-[1.2s] ease-editorial group-hover:scale-[1.02] md:p-5"
      />
      <span className="pointer-events-none absolute bottom-2 right-2 z-10 flex h-7 w-7 items-center justify-center bg-ink/85 text-paper opacity-0 transition-opacity duration-300 group-hover:opacity-100">
        <ExpandGlyph />
      </span>
    </button>
  );
}

function NavButton({
  direction,
  onClick,
  disabled,
}: {
  direction: "prev" | "next";
  onClick: () => void;
  disabled: boolean;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-label={direction === "prev" ? "Previous spread" : "Next spread"}
      className="z-10 flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-paper text-ink shadow-[0_10px_30px_rgba(0,0,0,0.4)] transition-colors hover:bg-terracotta hover:text-paper disabled:pointer-events-none disabled:opacity-20 md:h-12 md:w-12"
    >
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
        {direction === "prev" ? (
          <path d="M10 3 5 8l5 5" strokeLinecap="round" strokeLinejoin="round" />
        ) : (
          <path d="M6 3l5 5-5 5" strokeLinecap="round" strokeLinejoin="round" />
        )}
      </svg>
    </button>
  );
}

function ExpandGlyph() {
  return (
    <svg width="12" height="12" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
      <path d="M2 6V2h4M14 6V2h-4M2 10v4h4M14 10v4h-4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
