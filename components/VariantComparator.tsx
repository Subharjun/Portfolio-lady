"use client";

import Image from "next/image";
import { useCallback, useRef, useState } from "react";
import type { Variant } from "@/lib/projects";
import { img } from "@/lib/images";
import { useLightbox } from "./Lightbox";

/**
 * Design-options comparator. For two schemes it offers a draggable before/after
 * slider so massing/height options can be read against each other in place,
 * plus a side-by-side comparison of the stats printed on each sheet.
 */
export function VariantComparator({ variants }: { variants: Variant[] }) {
  const pair = variants.length >= 2;
  return (
    <div className="px-4 md:px-8">
      {pair ? (
        <BeforeAfter a={variants[0]} b={variants[1]} />
      ) : (
        <SingleVariant variant={variants[0]} />
      )}

      <div className="mt-8 grid grid-cols-1 gap-px overflow-hidden border border-ink/12 bg-ink/12 sm:grid-cols-2">
        {variants.map((v, i) => (
          <div key={v.id} className="bg-paper p-5 md:p-7">
            <p className="eyebrow mb-1">
              {i === 0 ? "Scheme A" : i === 1 ? "Scheme B" : `Scheme ${i + 1}`}
            </p>
            <h4 className="mb-4 font-display text-xl font-semibold tracking-tight">
              {v.title}
            </h4>
            <dl className="flex flex-col">
              {v.stats.map((s) => (
                <div
                  key={s.label}
                  className="flex items-baseline justify-between gap-4 border-b border-ink/10 py-2 last:border-b-0"
                >
                  <dt className="text-xs uppercase tracking-[0.14em] text-ink/50">
                    {s.label}
                  </dt>
                  <dd className="spec-value text-right">{s.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        ))}
      </div>
    </div>
  );
}

function BeforeAfter({ a, b }: { a: Variant; b: Variant }) {
  const [pos, setPos] = useState(50);
  const wrapRef = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);
  const { open } = useLightbox();

  const assetA = img(a.imageKey);
  const assetB = img(b.imageKey);

  const move = useCallback((clientX: number) => {
    const el = wrapRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const p = ((clientX - rect.left) / rect.width) * 100;
    setPos(Math.min(100, Math.max(0, p)));
  }, []);

  return (
    <div>
      <div
        ref={wrapRef}
        className="relative w-full touch-none select-none overflow-hidden plan-frame tilt-plate"
        style={{ aspectRatio: `${assetA.width} / ${assetA.height}` }}
        onPointerDown={(e) => {
          dragging.current = true;
          (e.target as Element).setPointerCapture?.(e.pointerId);
          move(e.clientX);
        }}
        onPointerMove={(e) => dragging.current && move(e.clientX)}
        onPointerUp={() => (dragging.current = false)}
        onPointerCancel={() => (dragging.current = false)}
      >
        {/* Base (Scheme B) */}
        <Image
          src={assetB.src}
          alt={b.alt}
          fill
          sizes="(max-width: 768px) 100vw, 88vw"
          placeholder="blur"
          blurDataURL={assetB.blurDataURL}
          className="object-contain"
        />
        {/* Top (Scheme A) clipped to slider position */}
        <div
          className="absolute inset-0"
          style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}
        >
          <Image
            src={assetA.src}
            alt={a.alt}
            fill
            sizes="(max-width: 768px) 100vw, 88vw"
            placeholder="blur"
            blurDataURL={assetA.blurDataURL}
            className="object-contain"
          />
        </div>

        {/* Labels */}
        <span className="pointer-events-none absolute left-3 top-3 bg-ink/85 px-2.5 py-1 text-[0.6rem] uppercase tracking-[0.2em] text-paper">
          {a.label}
        </span>
        <span className="pointer-events-none absolute right-3 top-3 bg-ink/85 px-2.5 py-1 text-[0.6rem] uppercase tracking-[0.2em] text-paper">
          {b.label}
        </span>

        {/* Divider + handle */}
        <div
          className="pointer-events-none absolute inset-y-0 w-[2px] bg-terracotta"
          style={{ left: `${pos}%` }}
        >
          <span className="absolute top-1/2 left-1/2 flex h-9 w-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-terracotta text-paper shadow-lg">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden>
              <path d="M6 4L2 8l4 4M10 4l4 4-4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
        </div>

        {/* range input for keyboard/accessibility */}
        <input
          type="range"
          min={0}
          max={100}
          value={pos}
          onChange={(e) => setPos(Number(e.target.value))}
          aria-label={`Reveal ${a.label} versus ${b.label}`}
          className="absolute inset-x-0 bottom-0 z-10 h-10 w-full cursor-ew-resize opacity-0"
        />
      </div>

      <div className="mt-3 flex flex-wrap items-center justify-between gap-3 px-1">
        <p className="text-sm text-ink/55">
          Drag the divider to compare the two schemes in place.
        </p>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => open({ asset: assetA, alt: a.alt, caption: a.title })}
            className="border border-ink/25 px-3 py-1.5 text-[0.62rem] uppercase tracking-[0.18em] transition-colors hover:bg-ink hover:text-paper"
          >
            {a.label} full-screen
          </button>
          <button
            type="button"
            onClick={() => open({ asset: assetB, alt: b.alt, caption: b.title })}
            className="border border-ink/25 px-3 py-1.5 text-[0.62rem] uppercase tracking-[0.18em] transition-colors hover:bg-ink hover:text-paper"
          >
            {b.label} full-screen
          </button>
        </div>
      </div>
    </div>
  );
}

function SingleVariant({ variant }: { variant: Variant }) {
  const asset = img(variant.imageKey);
  const { open } = useLightbox();
  return (
    <button
      type="button"
      onClick={() => open({ asset, alt: variant.alt, caption: variant.title })}
      className="block w-full cursor-zoom-in overflow-hidden plan-frame tilt-plate"
    >
      <Image
        src={asset.src}
        alt={variant.alt}
        width={asset.width}
        height={asset.height}
        sizes="(max-width: 768px) 100vw, 88vw"
        placeholder="blur"
        blurDataURL={asset.blurDataURL}
        className="h-auto w-full"
      />
    </button>
  );
}
