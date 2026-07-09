"use client";

import Image from "next/image";
import { img } from "@/lib/images";
import { useLightbox } from "./Lightbox";
import { Reveal } from "./Motion";

/**
 * A framed technical drawing. Reads as a "framed drawing" against the paper
 * background (thin border + soft shadow) and opens the pan-zoom lightbox.
 */
export function PlanFigure({
  imageKey,
  alt,
  caption,
  priority = false,
  sizes = "(max-width: 768px) 100vw, 88vw",
  className = "",
  frameClassName = "",
}: {
  imageKey: string;
  alt: string;
  caption?: string;
  priority?: boolean;
  sizes?: string;
  className?: string;
  frameClassName?: string;
}) {
  const asset = img(imageKey);
  const { open } = useLightbox();

  return (
    <figure className={className}>
      <Reveal scale>
        <button
          type="button"
          onClick={() => open({ asset, alt, caption })}
          className={`group relative block w-full cursor-zoom-in overflow-hidden plan-frame tilt-plate ${frameClassName}`}
          aria-label={`Open drawing full screen: ${alt}`}
        >
          <Image
            src={asset.src}
            alt={alt}
            width={asset.width}
            height={asset.height}
            sizes={sizes}
            placeholder="blur"
            blurDataURL={asset.blurDataURL}
            priority={priority}
            className="h-auto w-full transition-transform duration-[1.2s] ease-editorial group-hover:scale-[1.015]"
          />
          <span className="pointer-events-none absolute bottom-3 right-3 flex items-center gap-1.5 bg-ink/85 px-2.5 py-1.5 text-[0.6rem] uppercase tracking-[0.2em] text-paper opacity-0 transition-opacity duration-300 group-hover:opacity-100">
            <ZoomGlyph /> Zoom
          </span>
        </button>
      </Reveal>
      {caption && (
        <figcaption className="mt-3 max-w-prose px-1 text-sm leading-relaxed text-ink/55">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}

function ZoomGlyph() {
  return (
    <svg
      width="11"
      height="11"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      aria-hidden
    >
      <circle cx="7" cy="7" r="5" />
      <line x1="11" y1="11" x2="15" y2="15" />
      <line x1="7" y1="4.5" x2="7" y2="9.5" />
      <line x1="4.5" y1="7" x2="9.5" y2="7" />
    </svg>
  );
}
